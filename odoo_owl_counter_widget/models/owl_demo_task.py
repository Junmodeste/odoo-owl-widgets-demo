from odoo import api, fields, models


class OwlDemoTask(models.Model):
    """Modèle minimal servant de support aux deux widgets."""

    _name = "owl.demo.task"
    _description = "OWL Widgets Demo Task"

    name = fields.Char(required=True)
    quantity = fields.Integer(default=1)
    message = fields.Char()
    invoiced = fields.Boolean()
    state = fields.Selection(
        [
            ("draft", "Draft"),
            ("in_progress", "In Progress"),
            ("done", "Done"),
            ("blocked", "Blocked"),
        ],
        default="draft",
        required=True,
    )

    @api.model
    def get_dashboard_data(self):
        """Une carte par état, états sans tâche compris, avec une seule requête SQL."""
        groups = {
            state: (count, quantity)
            for state, count, quantity in self._read_group([], ["state"], ["__count", "quantity:sum"])
        }
        cards = []
        for state, label in self._fields["state"]._description_selection(self.env):
            count, quantity = groups.get(state, (0, 0))
            cards.append({"state": state, "label": label, "count": count, "quantity": quantity or 0})
        return cards
