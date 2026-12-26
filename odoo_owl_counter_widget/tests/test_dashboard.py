from odoo.tests import TransactionCase, new_test_user, tagged


@tagged("post_install", "-at_install")
class TestDashboard(TransactionCase):

    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.env["owl.demo.task"].search([]).unlink()
        cls.env["owl.demo.task"].create([
            {"name": "A", "state": "draft", "quantity": 2},
            {"name": "B", "state": "draft", "quantity": 3},
            {"name": "C", "state": "done", "quantity": 7},
        ])

    def test_one_card_per_state(self):
        user = new_test_user(self.env, login="dashboard_user", groups="base.group_user")
        cards = self.env["owl.demo.task"].with_user(user).get_dashboard_data()
        self.assertEqual(
            [(card["state"], card["count"], card["quantity"]) for card in cards],
            [("draft", 2, 5), ("in_progress", 0, 0), ("done", 1, 7), ("blocked", 0, 0)],
        )

    def test_labels_follow_user_language(self):
        self.env["res.lang"]._activate_lang("fr_FR")
        self.env["ir.module.module"]._load_module_terms(["odoo_owl_counter_widget"], ["fr_FR"])
        cards = self.env["owl.demo.task"].with_context(lang="fr_FR").get_dashboard_data()
        self.assertEqual([card["label"] for card in cards], ["Brouillon", "En cours", "Terminé", "Bloqué"])
