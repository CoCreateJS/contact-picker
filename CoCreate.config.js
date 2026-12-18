module.exports = {
    organizationId: "",
    key: "",
    host: "",
    sources: [
        {
            array: "files",
            object: {
                name: "index.html",
                path: "/docs/contact-picker",
                pathname: "/docs/contact-picker/index.html",
                src: "{{./docs/index.html}}",
                host: ["CoCreateJS.com", "general.CoCreateJS.com"],
                directory: "contact-picker",
                "content-type": "{{content-type}}",
                public: "true"
            }
        }
    ]
};
