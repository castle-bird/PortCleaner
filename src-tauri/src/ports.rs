//! Finds the programs that hold TCP ports open, and stops them.

use std::collections::BTreeMap;

use listeners::{Listener, Process, Protocol, SocketState};
use serde::Serialize;
use sysinfo::{Pid, ProcessesToUpdate, System};

#[derive(Serialize)]
pub struct Port {
    port: u16,
    /// Reachable from other devices, not only from this PC.
    public: bool,
}

/// One running program and every TCP port it listens on.
#[derive(Serialize)]
pub struct Program {
    pid: u32,
    name: String,
    path: String,
    /// System process or this app itself: shown but never stopped.
    locked: bool,
    /// Looks like a server the user started, not an app's internal port.
    dev: bool,
    /// Sorted by port number, never empty.
    ports: Vec<Port>,
}

fn is_locked(pid: u32, path: &str) -> bool {
    let windows = std::env::var("SystemRoot")
        .unwrap_or_else(|_| r"C:\Windows".into())
        .to_ascii_lowercase();
    pid <= 4
        || pid == std::process::id()
        || path.is_empty()
        || path.to_ascii_lowercase().starts_with(&windows)
}

/// Programs that run the user's code. `python` also covers names like `python3.12`.
const RUNTIMES: [&str; 9] = [
    "node", "deno", "bun", "java", "javaw", "php", "ruby", "dotnet", "python",
];
/// Ports from here up are handed out by the OS; lower ones were picked by a person.
const FIRST_AUTO_PORT: u16 = 49152;

/// A code runtime listening on a hand-picked port is most likely a dev server.
fn is_dev(name: &str, lowest_port: u16) -> bool {
    let name = name.to_ascii_lowercase();
    let stem = name.strip_suffix(".exe").unwrap_or(&name);
    lowest_port < FIRST_AUTO_PORT && (RUNTIMES.contains(&stem) || stem.starts_with("python"))
}

/// Every program with a listening TCP port, ordered by its lowest port.
pub fn scan() -> Result<Vec<Program>, String> {
    // pid -> (process, port -> public). The same port often listens on both IPv4 and IPv6.
    let mut by_pid: BTreeMap<u32, (Process, BTreeMap<u16, bool>)> = BTreeMap::new();
    for listener in listeners::get_all().map_err(|e| e.to_string())? {
        let Listener { process, socket, protocol, state } = listener;
        if protocol != Protocol::TCP || state != SocketState::Listen {
            continue;
        }
        let (_, ports) = by_pid
            .entry(process.pid)
            .or_insert_with(|| (process, BTreeMap::new()));
        *ports.entry(socket.port()).or_default() |= !socket.ip().is_loopback();
    }

    let mut programs: Vec<Program> = by_pid
        .into_values()
        .map(|(process, ports)| {
            let locked = is_locked(process.pid, &process.path);
            // BTreeMap keys are sorted, so the first one is the lowest port.
            let lowest_port = *ports.keys().next().unwrap_or(&u16::MAX);
            Program {
                pid: process.pid,
                locked,
                dev: !locked && is_dev(&process.name, lowest_port),
                name: process.name,
                path: process.path,
                ports: ports
                    .into_iter()
                    .map(|(port, public)| Port { port, public })
                    .collect(),
            }
        })
        .collect();
    programs.sort_by_key(|program| program.ports[0].port);
    Ok(programs)
}

/// Stops the program, which closes all of its ports.
pub fn stop(pid: u32) -> Result<(), String> {
    // Scan again so a stale or forged pid can't stop something that holds no port.
    let target = scan()?
        .into_iter()
        .find(|program| program.pid == pid)
        .ok_or("ERR_GONE")?;
    if target.locked {
        return Err("ERR_LOCKED".into());
    }
    let pid = Pid::from_u32(pid);
    let mut system = System::new().map_err(|e| e.to_string())?;
    system.refresh_processes(ProcessesToUpdate::Some(&[pid]), true);
    match system.process(pid) {
        Some(process) if process.kill() => Ok(()),
        Some(_) => Err("ERR_DENIED".into()),
        None => Err("ERR_STOPPED".into()),
    }
}
