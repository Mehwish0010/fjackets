import { defineField, defineType } from 'sanity';

export const discountType = defineType({
  name: 'discount',
  title: 'Discount Code',
  type: 'document',
  fields: [
    defineField({
      name: 'code',
      title: 'Discount Code',
      type: 'string',
      validation: (Rule) => Rule.required().uppercase().unique(),
      description: 'The actual discount code (e.g., SAVE10, FREESHIP)',
    }),
    defineField({
      name: 'type',
      title: 'Discount Type',
      type: 'string',
      options: {
        list: [
          { title: 'Percentage', value: 'percentage' },
          { title: 'Fixed Amount', value: 'fixed' },
          { title: 'Free Shipping', value: 'free_shipping' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
      initialValue: 'percentage',
    }),
    defineField({
      name: 'value',
      title: 'Discount Value',
      type: 'number',
      validation: (Rule) => Rule.required().min(0),
      description: 'Percentage (e.g., 10 for 10%) or fixed amount (e.g., 20 for $20)',
    }),
    defineField({
      name: 'minOrderAmount',
      title: 'Minimum Order Amount',
      type: 'number',
      description: 'Minimum order total for the discount to apply (optional)',
    }),
    defineField({
      name: 'expirationDate',
      title: 'Expiration Date',
      type: 'datetime',
      options: {
        dateFormat: 'YYYY-MM-DD',
        timeFormat: 'HH:mm',
        calendarTodayLabel: 'Today',
      },
      description: 'Date and time when the discount code expires (optional)',
    }),
    defineField({
      name: 'usageLimit',
      title: 'Usage Limit',
      type: 'number',
      description: 'Maximum number of times this discount code can be used in total (optional)',
    }),
    defineField({
      name: 'usedCount',
      title: 'Times Used',
      type: 'number',
      initialValue: 0,
      readOnly: true,
      description: 'Number of times this discount code has been used',
    }),
    defineField({
      name: 'isActive',
      title: 'Is Active',
      type: 'boolean',
      initialValue: true,
      description: 'Whether the discount code is currently active and can be used',
    }),
  ],
});
