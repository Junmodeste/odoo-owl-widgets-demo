/**
 * Widget de champ « confirm_toggle » : interrupteur qui demande confirmation
 * avant de s'activer. L'arrêt reste immédiat.
 *
 * Au lieu de tout réécrire, on hérite d'un widget d'Odoo (boolean_toggle) et on
 * ne change que onChange(). Template, props et lecture seule viennent du parent.
 *
 * Usage : <field name="invoiced" widget="confirm_toggle"/>
 */
import { ConfirmationDialog } from "@web/core/confirmation_dialog/confirmation_dialog";
import { _t } from "@web/core/l10n/translation";
import { registry } from "@web/core/registry";
import { useService } from "@web/core/utils/hooks";
import {
    booleanToggleField,
    BooleanToggleField,
} from "@web/views/fields/boolean_toggle/boolean_toggle_field";

export class ConfirmToggleField extends BooleanToggleField {
    setup() {
        super.setup();
        this.dialog = useService("dialog");
    }

    onChange(newValue) {
        if (!newValue) {
            return super.onChange(newValue);
        }
        // Le navigateur a déjà coché la case : l'état doit suivre, sinon Owl ne
        // verrait aucune différence à redessiner lors d'une annulation.
        this.state.value = true;
        this.dialog.add(ConfirmationDialog, {
            body: _t('Turn on "%s"?', this.props.record.fields[this.props.name].string),
            confirm: () => super.onChange(true),
            // Appelé aussi par la croix et la touche Échap.
            cancel: () => {
                this.state.value = false;
            },
        });
    }
}

export const confirmToggleField = {
    ...booleanToggleField,
    component: ConfirmToggleField,
    displayName: _t("Toggle with Confirmation"),
};

registry.category("fields").add("confirm_toggle", confirmToggleField);
