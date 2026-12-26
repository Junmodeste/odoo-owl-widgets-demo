import { expect, test } from "@odoo/hoot";
import { press } from "@odoo/hoot-dom";
import { animationFrame } from "@odoo/hoot-mock";
import { contains, defineModels, fields, models, mountView } from "@web/../tests/web_test_helpers";

class Task extends models.Model {
    _name = "owl.demo.task";

    invoiced = fields.Boolean({ string: "Invoiced" });

    _records = [
        { id: 1, invoiced: false },
        { id: 2, invoiced: true },
    ];
}

defineModels([Task]);

const TOGGLE = ".o_field_widget[name=invoiced] input";

const mountForm = (resId, attributes = "") =>
    mountView({
        resModel: "owl.demo.task",
        resId,
        type: "form",
        arch: `<form><field name="invoiced" widget="confirm_toggle" ${attributes}/></form>`,
    });

test("confirm_toggle: turned on only after confirmation", async () => {
    await mountForm(1);
    await contains(TOGGLE).click();
    expect(".modal-body").toHaveText('Turn on "Invoiced"?');

    await contains(".modal-footer .btn-primary").click();
    expect(".modal").toHaveCount(0);
    expect(TOGGLE).toBeChecked();
});

test("confirm_toggle: cancel and Escape restore the previous value", async () => {
    await mountForm(1);
    await contains(TOGGLE).click();
    expect(TOGGLE).toBeChecked();
    await contains(".modal-footer .btn-secondary").click();
    expect(TOGGLE).not.toBeChecked();

    await contains(TOGGLE).click();
    expect(TOGGLE).toBeChecked();
    await press("Escape");
    await animationFrame();
    expect(".modal").toHaveCount(0);
    expect(TOGGLE).not.toBeChecked();
});

test("confirm_toggle: turned off without confirmation", async () => {
    await mountForm(2);
    expect(TOGGLE).toBeChecked();
    await contains(TOGGLE).click();
    expect(TOGGLE).not.toBeChecked();
    expect(".modal").toHaveCount(0);
});

test("confirm_toggle: disabled in readonly mode", async () => {
    await mountForm(1, `readonly="1"`);
    expect(TOGGLE).not.toBeEnabled();
});
