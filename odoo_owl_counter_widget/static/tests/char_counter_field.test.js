import { expect, test } from "@odoo/hoot";
import { edit, queryOne, waitFor } from "@odoo/hoot-dom";
import { animationFrame } from "@odoo/hoot-mock";
import { contains, defineModels, fields, models, mountView, onRpc } from "@web/../tests/web_test_helpers";

class Task extends models.Model {
    _name = "owl.demo.task";

    message = fields.Char();

    _records = [{ id: 1, message: "Bonjour" }];
}

defineModels([Task]);

const mountForm = (attributes = "") =>
    mountView({
        resModel: "owl.demo.task",
        resId: 1,
        type: "form",
        arch: `<form><field name="message" widget="char_counter" ${attributes}/></form>`,
    });

test("char_counter: counts while typing and warns above the limit", async () => {
    await mountForm(`options="{'max': 10}"`);
    expect(".o_char_counter").toHaveText("7 / 10");
    expect(".o_char_counter").not.toHaveClass("text-danger");

    // edit() sans confirm : le champ garde le focus, rien n'est encore enregistré.
    await contains(".o_field_widget[name=message] input").click();
    await edit("Bonjour Awa !");
    await animationFrame();
    expect(".o_char_counter").toHaveText("13 / 10");
    expect(".o_char_counter").toHaveClass("text-danger");
});

test("char_counter: saves the trimmed text, discard resets the counter", async () => {
    onRpc("web_save", ({ args }) => {
        expect.step(args[1].message);
    });
    await mountForm();
    expect(".o_char_counter").toHaveText("7 / 160");

    // Même texte une fois nettoyé : l'enregistrement ne change pas.
    await contains(".o_field_widget[name=message] input").edit("Bonjour ");
    expect(queryOne(".o_field_widget[name=message] input").value).toBe("Bonjour");
    expect(".o_char_counter").toHaveText("7 / 160");

    await contains(".o_field_widget[name=message] input").edit("  Merci  ");
    expect(".o_char_counter").toHaveText("5 / 160");
    await contains(".o_form_button_save").click();
    expect.verifySteps(["Merci"]);

    await contains(".o_field_widget[name=message] input").edit("Merci beaucoup");
    expect(".o_char_counter").toHaveText("14 / 160");
    await contains(".o_form_button_cancel").click();
    // Le compteur suit l'enregistrement une image plus tard : on attend.
    await waitFor(".o_char_counter:contains('5 / 160')");
    expect(queryOne(".o_field_widget[name=message] input").value).toBe("Merci");
});

test("char_counter: plain text in readonly mode", async () => {
    await mountForm(`readonly="1"`);
    expect(".o_field_widget[name=message]").toHaveText("Bonjour");
    expect(".o_field_widget[name=message] input").toHaveCount(0);
});
