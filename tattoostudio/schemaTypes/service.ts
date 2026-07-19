import {defineField, defineType} from 'sanity'

export const servicesType = defineType({
  name: 'services',
  title: 'Услуги',
  type: 'document',
  fields: [
    defineField({
      name: 'servicename',
      title: 'Название услуги',
      type: 'string',
    }),
    defineField({
      name: 'price',
      title: 'Стоимость',
      type: 'string',
    }),
  ],
})
