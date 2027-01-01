import { expect, test } from "@odoo/hoot";
import {
    contains,
    defineModels,
    fields,
    models,
    mountView,
    onRpc,
} from "@web/../tests/web_test_helpers";

class Task extends models.Model {
    _name = "owl.demo.task";

    message = fields.Char();

    _records = [{ id: 1, message: "Devis & facture #12" }];
}

defineModels([Task]);

const WIDGET = `<widget name="whatsapp_link" options="{'field': 'message'}"/>`;

const mountForm = (content) =>
    mountView({
        resModel: "owl.demo.task",
        resId: 1,
        type: "form",
        arch: `<form>${content}</form>`,
    });

test("whatsapp_link: follows the field and disappears when it is empty", async () => {
    onRpc("web_save", ({ args }) => {
        expect.step(args[1].message);
    });
    await mountForm(`<field name="message"/>${WIDGET}`);
    expect(".o_whatsapp_link").toHaveAttribute(
        "href",
        "https://wa.me/?text=Devis%20%26%20facture%20%2312"
    );
    expect(".o_whatsapp_link").toHaveAttribute("rel", "noopener noreferrer");

    await contains(".o_field_widget[name=message] input").edit("Merci");
    expect(".o_whatsapp_link").toHaveAttribute("href", "https://wa.me/?text=Merci");
    // Le widget lit le champ sans empêcher son enregistrement.
    await contains(".o_form_button_save").click();
    expect.verifySteps(["Merci"]);

    await contains(".o_field_widget[name=message] input").edit("");
    expect(".o_whatsapp_link").toHaveCount(0);
});

test("whatsapp_link: loads its field when the view does not show it", async () => {
    await mountForm(WIDGET);
    expect(".o_whatsapp_link").toHaveAttribute(
        "href",
        "https://wa.me/?text=Devis%20%26%20facture%20%2312"
    );
});
