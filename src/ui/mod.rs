mod components;
use crate::AppWindow;

pub fn register(app_window: &AppWindow) {
    components::sidebar::register(app_window);
}