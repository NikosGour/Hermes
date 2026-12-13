use crate::SidebarProps;
use slint::ComponentHandle;
use tracing::info;
use crate::AppWindow;

pub fn register(app_window: &AppWindow) {
   let sidebar_props = app_window.global::<SidebarProps>();
   sidebar_props.on_increment(|| {
       info!("yippie")
   });

   let app= app_window.as_weak();
   app_window.on_increment(move || {
       info!("double yippie");
       if let Some(app) = app.upgrade() {
           app.set_app_sidebar_count(app.get_app_sidebar_count() + 1)
       }
   })

}