fn main() {
    tauri_helper::generate_command_file(
        tauri_helper::TauriHelperOptions::new(true, None)
    );
    tauri_build::build()
}
