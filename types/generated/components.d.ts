import type { Schema, Struct } from '@strapi/strapi';

export interface SharedAccordionListItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_accordion_list_items';
  info: {
    displayName: 'accordion.list-item';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'shared.accordion-list-item': SharedAccordionListItem;
    }
  }
}
