use crate::lib::request::Request;
use std::collections::HashMap;

pub struct Directory {
    name: String,
    requests: Option<Vec<Request>>,
    directories: Option<Vec<Directory>>,
}

pub struct Sack {
    name: String,
    directory_root: Directory,
    variables: Variables,
}

pub struct Context {
    name: String,
    variables: Variables,
}

pub type Variables = HashMap<String, String>;
