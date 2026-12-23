mod ports;
mod tray;

use tauri::WindowEvent;

#[tauri::command(async)]
fn list_programs() -> Result<Vec<ports::Program>, String> {
    ports::scan()
}

#[tauri::command(async)]
fn clean_program(pid: u32) -> Result<(), String> {
    ports::stop(pid)
}

#[tauri::command]
fn set_locale(app: tauri::AppHandle, lang: String) {
    tray::set_locale(&app, &lang);
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let builder = tauri::Builder::default();
    #[cfg(desktop)]
    let builder = builder.plugin(tauri_plugin_single_instance::init(|app, _args, _cwd| {
        tray::show_main(app);
    }));

    builder
        .setup(|app| {
            tray::create(app)?;
            Ok(())
        })
        // Closing the window keeps the app in the tray; Quit in the tray menu exits.
        .on_window_event(|window, event| {
            if let WindowEvent::CloseRequested { api, .. } = event {
                api.prevent_close();
                let _ = window.hide();
            }
        })
        .invoke_handler(tauri::generate_handler![list_programs, clean_program, set_locale])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
