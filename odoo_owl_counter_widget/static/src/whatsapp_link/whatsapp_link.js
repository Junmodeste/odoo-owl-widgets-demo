/**
 * Widget de vue « whatsapp_link » : lien qui ouvre WhatsApp avec le texte d'un
 * champ déjà écrit. L'utilisateur choisit le contact et envoie lui-même.
 *
 * Un widget de vue (<widget>) n'est lié à aucun champ, contrairement à
 * <field widget="...">. Il reçoit l'enregistrement entier et vit dans le
 * registre `view_widgets`.
 *
 * Usage : <widget name="whatsapp_link" options="{'field': 'message'}"/>
 */
import { Component, t, useProps } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { standardWidgetProps } from "@web/views/widgets/standard_widget_props";

export class WhatsappLink extends Component {
    static template = "odoo_owl_counter_widget.WhatsappLink";
    props = useProps({
        ...standardWidgetProps,
        field: t.string(),
    });

    /** Recalculé à chaque changement de l'enregistrement, même avant la sauvegarde. */
    get url() {
        const text = this.props.record.data[this.props.field];
        // encodeURIComponent : sans lui, un « & » ou un « # » couperait le message.
        return text ? `https://wa.me/?text=${encodeURIComponent(text)}` : "";
    }
}

export const whatsappLink = {
    component: WhatsappLink,
    extractProps: ({ options }) => ({
        field: options.field,
    }),
    // Le champ est chargé même s'il n'est pas affiché dans la vue.
    fieldDependencies: ({ options }) => [{ name: options.field, type: "char" }],
};

registry.category("view_widgets").add("whatsapp_link", whatsappLink);
