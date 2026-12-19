use std::collections::HashMap;

#[derive(Default, Debug)]
pub struct GeneralRequest {
    url: Url,
    headers: Headers,
    cookies: Cookies,
}

#[derive(Debug)]
pub enum Request {
    Get {
        general_request: GeneralRequest,
        query_params: QueryParams,
    },
    Post {
        general_request: GeneralRequest,
        body: Body,
    },
    Patch {
        general_request: GeneralRequest,
        body: Body,
    },
    Put {
        general_request: GeneralRequest,
        body: Body,
    },
    Delete {
        general_request: GeneralRequest,
        body: Body,
    },
}

impl Request {
    pub fn get_verb(&self) -> HttpVerb {
        match self {
            Request::Get { .. } => HttpVerb::Get,
            Request::Post { .. } => HttpVerb::Post,
            Request::Patch { .. } => HttpVerb::Patch,
            Request::Put { .. } => HttpVerb::Put,
            Request::Delete { .. } => HttpVerb::Delete,
        }
    }

    pub fn new(http_verb: HttpVerb) -> Request {
        match http_verb {
            HttpVerb::Get => Request::Get {
                general_request: GeneralRequest::default(),
                query_params: QueryParams::default(),
            },
            HttpVerb::Post => Request::Post {
                general_request: GeneralRequest::default(),
                body: Body::default(),
            },
            HttpVerb::Patch => Request::Patch {
                general_request: GeneralRequest::default(),
                body: Body::default(),
            },
            HttpVerb::Put => Request::Put {
                general_request: GeneralRequest::default(),
                body: Body::default(),
            },
            HttpVerb::Delete => Request::Delete {
                general_request: GeneralRequest::default(),
                body: Body::default(),
            },
        }
    }
}

#[derive(Debug)]
pub enum HttpVerb {
    Get,
    Post,
    Patch,
    Put,
    Delete,
}

pub type Url = String;
pub type Body = String;
pub type QueryParams = HashMap<String, String>;
pub type Headers = HashMap<String, String>;
pub type Cookies = HashMap<String, String>;
