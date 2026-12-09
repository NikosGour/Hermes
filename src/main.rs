// #![windows_subsystem = "windows"]
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
mod utils;

use crate::utils::init_logging;
use std::error::Error;

slint::include_modules!();
fn main() -> Result<(), Box<dyn Error>> {
    init_logging();
    let ui = AppWindow::new()?;
    slint_kit::install(&ui);

    ui.show()?;
    Ok(slint::run_event_loop()?)
}
