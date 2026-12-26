{
    "name": "OWL Widgets Demo",
    "summary": "Educational OWL examples for Odoo 18: field widgets and a dashboard",
    "version": "18.0.1.2.0",
    "category": "Hidden/Tools",
    "license": "LGPL-3",
    "author": "Koffi Modeste Junior",
    "website": "https://github.com/Junmodeste/odoo-owl-widgets-demo",
    "depends": ["web"],
    "data": [
        "security/ir.model.access.csv",
        "views/owl_demo_task_views.xml",
    ],
    "demo": [
        "demo/owl_demo_task_demo.xml",
    ],
    "assets": {
        # Chargés dans le client web (backend).
        "web.assets_backend": [
            "odoo_owl_counter_widget/static/src/**/*",
        ],
        # Chargés uniquement par la page de tests JS /web/tests (hoot).
        "web.assets_unit_tests": [
            "odoo_owl_counter_widget/static/tests/**/*.test.js",
        ],
    },
    "installable": True,
    "application": True,
}
