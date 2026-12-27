use crate::lib::structure::Variables;

pub mod request;
pub mod structure;

pub fn resolve_variables(text: String, variables: Variables) -> String {
    todo!()
}

#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let specta_builder =
        tauri_specta::Builder::new().commands(tauri_helper::specta_collect_commands!());

    // Generate TypeScript bindings in development.
    #[cfg(debug_assertions)]
    specta_builder
        .export(
            specta_typescript::Typescript::default(),
            "../src/lib/bindings.ts",
        )
        .expect("Failed to export TypeScript bindings");
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri_helper::tauri_collect_commands!())
        .setup(move |app| {
            specta_builder
                .mount_events(app)
                .expect("Failed to mount specta events");
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
