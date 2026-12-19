// #![windows_subsystem = "windows"]
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
mod ui;
mod utils;
mod lib;

use crate::utils::init_logging;
use std::error::Error;

slint::include_modules!();
fn main() -> Result<(), Box<dyn Error>> {
    init_logging();
    // let window = AppWindow::new()?;
    // slint_kit::install(&window);
    //
    // ui::register(&window);
    // window.show()?;
    // Ok(slint::run_event_loop()?)
    Ok(())
}
