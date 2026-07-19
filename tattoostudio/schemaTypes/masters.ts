import {defineField, defineType} from 'sanity'

export const mastersType = defineType({
  name: 'masters',
  title: 'Наши мастера',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Имя мастера',
      type: 'string',
    }),
    defineField({
      name: 'photomaster',
      title: 'Фото мастера',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'specific',
      title: 'Специализация мастера',
      type: 'string',
      description: 'Например, тату-мастер/пирсинг-мастер',
    }),
    defineField({
      name: 'experience',
      title: 'Опыт работы',
      type: 'string',
    }),
  ],
})
