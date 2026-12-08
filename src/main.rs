// #![windows_subsystem = "windows"]
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
mod utils;

use crate::utils::init_logging;
use std::error::Error;

slint::include_modules!();
fn main() -> Result<(), Box<dyn Error>> {
    init_logging();
    let ui = AppWindow::new()?;

    let ui_handle = ui.as_weak();
    ui.on_request_increase_value(move || {
        let ui = ui_handle.unwrap();
        ui.set_counter(ui.get_counter() + 1);
    });

    ui.show()?;
    Ok(slint::run_event_loop()?)
}
