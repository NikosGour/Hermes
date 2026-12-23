// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod lib;
use crate::utils::init_logging;

mod utils;

fn main() {
    init_logging();
    lib::run()
}
