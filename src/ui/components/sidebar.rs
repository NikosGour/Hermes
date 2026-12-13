use crate::AppWindow;
use slint::ComponentHandle;
use tracing::{error, info};

pub fn register(app_window: &AppWindow) {
    let app = app_window.as_weak();
    app_window.on_increment(move || {
        let Some(app) = app.upgrade() else {
            error!("no app");
            return;
        };
        increment(app)
    })
}

fn increment(app: AppWindow) {
    info!("double yippie");
    app.set_sidebar_count(app.get_sidebar_count() + 1)
}
