export const analyticsJsonSchema = {
  type: 'object',

  additionalProperties: false,

  required: [
    'summary',
    'strengths',
    'weaknesses',
    'recommendations',
    'suggestedTopics',
    'suggestedDifficulty',
  ],

  properties: {
    summary: {
      type: 'string',
    },

    strengths: {
      type: 'array',
      maxItems: 5,
      items: {
        type: 'string',
      },
    },

    weaknesses: {
      type: 'array',
      maxItems: 5,
      items: {
        type: 'string',
      },
    },

    recommendations: {
      type: 'array',
      minItems: 1,
      maxItems: 5,
      items: {
        type: 'string',
      },
    },

    suggestedTopics: {
      type: 'array',
      maxItems: 5,
      items: {
        type: 'string',
      },
    },

    suggestedDifficulty: {
      type: 'string',
      enum: [
        'EASY',
        'MEDIUM',
        'HARD',
      ],
    },
  },
} as const;