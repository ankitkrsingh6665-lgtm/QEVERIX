package com.softaura.com.softaura.config;

public final class ApiEndpoints {

    private ApiEndpoints() {}
    public static final String API_BASE = "/api";
    public static final class Auth {
        public static final String BASE = API_BASE + "/auth";
        public static final String SIGNUP = "/signup";
        public static final String LOGIN = "/login";
    }
    public static final class Intern {
        public static final String BASE = API_BASE + "/intern";
        public static final String PROFILE = "/profile";
        public static final String RESUME = "/resume";
    }
    public static class  Payment {
        public  static final String Base = API_BASE+ "/payments";
        public static final String start_trail = "/start-trail";
        public static  final String start_payments = "/start";
        public static  final String payment_status = "/confirm";
    }
    public static class Task {
        public  static final String BASE = API_BASE+ "/tasks";
        public static final String MY = "/my";
        public static final String SUBMIT = "/submit";
    }

    public static class Admin {
        public static final String BASE = API_BASE+"/admin";
        public static final String ADMIN_TASK ="/assign_task";
    }
}
