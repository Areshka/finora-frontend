export const config = {
  name: 'theme',
  type: 'registry:style',
  tailwind: {
    config: {
      theme: {
        fontFamily: {
          heading: ['var(--font-family-heading)'],
          body: ['var(--font-family-body)'],
        },
        extend: {
          colors: {
            white: 'var(--white)',
            black: 'var(--black)',
            gray: {
              '50': 'var(--gray-50)',
              '100': 'var(--gray-100)',
              '200': 'var(--gray-200)',
              '300': 'var(--gray-300)',
              '400': 'var(--gray-400)',
              '500': 'var(--gray-500)',
              '600': 'var(--gray-600)',
              '700': 'var(--gray-700)',
              '800': 'var(--gray-800)',
              '900': 'var(--gray-900)',
              '950': 'var(--gray-950)',
            },
            red: {
              '50': 'var(--red-50)',
              '100': 'var(--red-100)',
              '200': 'var(--red-200)',
              '300': 'var(--red-300)',
              '400': 'var(--red-400)',
              '500': 'var(--red-500)',
              '600': 'var(--red-600)',
              '700': 'var(--red-700)',
              '800': 'var(--red-800)',
              '900': 'var(--red-900)',
              '950': 'var(--red-950)',
            },
            blue: {
              '50': 'var(--blue-50)',
              '100': 'var(--blue-100)',
              '200': 'var(--blue-200)',
              '300': 'var(--blue-300)',
              '400': 'var(--blue-400)',
              '500': 'var(--blue-500)',
            },
            green: {
              '50': 'var(--green-50)',
              '100': 'var(--green-100)',
              '200': 'var(--green-200)',
              '300': 'var(--green-300)',
              '400': 'var(--green-400)',
              '500': 'var(--green-500)',
            },
            yellow: {
              '50': 'var(--yellow-50)',
              '100': 'var(--yellow-100)',
              '200': 'var(--yellow-200)',
              '300': 'var(--yellow-300)',
              '400': 'var(--yellow-400)',
              '500': 'var(--yellow-500)',
            },
            azure: {
              '50': 'var(--azure-50)',
              '100': 'var(--azure-100)',
              '200': 'var(--azure-200)',
              '300': 'var(--azure-300)',
              '400': 'var(--azure-400)',
              '500': 'var(--azure-500)',
              '600': 'var(--azure-600)',
              '700': 'var(--azure-700)',
              '800': 'var(--azure-800)',
              '900': 'var(--azure-900)',
              '950': 'var(--azure-950)',
            },
            cyan: {
              '50': 'var(--cyan-50)',
              '100': 'var(--cyan-100)',
              '200': 'var(--cyan-200)',
              '300': 'var(--cyan-300)',
              '400': 'var(--cyan-400)',
              '500': 'var(--cyan-500)',
              '600': 'var(--cyan-600)',
              '700': 'var(--cyan-700)',
              '800': 'var(--cyan-800)',
              '900': 'var(--cyan-900)',
              '950': 'var(--cyan-950)',
            },
            orange: {
              '500': 'var(--orange-500)',
            },
            border: 'var(--border)',
            input: 'var(--input)',
            ring: 'var(--ring)',
            background: 'var(--background)',
            foreground: 'var(--foreground)',
            'outline-hover': 'var(--outline-hover)',
            'outline-pressed': 'var(--outline-pressed)',
            primary: {
              DEFAULT: 'var(--primary)',
              foreground: 'var(--primary-foreground)',
              hover: 'var(--primary-hover)',
              pressed: 'var(--primary-pressed)',
            },
            secondary: {
              DEFAULT: 'var(--secondary)',
              foreground: 'var(--secondary-foreground)',
              hover: 'var(--secondary-hover)',
              pressed: 'var(--secondary-pressed)',
            },
            destructive: {
              DEFAULT: 'var(--destructive)',
              foreground: 'var(--destructive-foreground)',
              hover: 'var(--destructive-hover)',
              pressed: 'var(--destructive-pressed)',
            },
            muted: {
              DEFAULT: 'var(--muted)',
              foreground: 'var(--muted-foreground)',
            },
            accent: {
              DEFAULT: 'var(--accent)',
              foreground: 'var(--accent-foreground)',
            },
            popover: {
              DEFAULT: 'var(--popover)',
              foreground: 'var(--popover-foreground)',
            },
            card: {
              DEFAULT: 'var(--card)',
              foreground: 'var(--card-foreground)',
            },
            info: {
              DEFAULT: 'var(--info)',
              border: 'var(--info-border)',
              foreground: 'var(--info-foreground)',
            },
            success: {
              DEFAULT: 'var(--success)',
              border: 'var(--success-border)',
              foreground: 'var(--success-foreground)',
            },
            warning: {
              DEFAULT: 'var(--warning)',
              border: 'var(--warning-border)',
              foreground: 'var(--warning-foreground)',
            },
            error: {
              DEFAULT: 'var(--error)',
              border: 'var(--error-border)',
              foreground: 'var(--error-foreground)',
            },
            outline: {
              hover: 'var(--outline-hover)',
              pressed: 'var(--outline-pressed)',
            },
          },
          borderRadius: {
            'theme-lg': '8px',
            'theme-md': '6px',
            'theme-sm': '4px',
          },
          backdropBlur: {
            none: 'none',
            sm: 'blur(4px)',
            DEFAULT: 'blur(8px)',
            md: 'blur(12px)',
            lg: 'blur(16px)',
          },
          boxShadow: {
            sm: '0px 1px 2px 0px rgba(0,0,0,0.05)',
            DEFAULT: '0px 1px 3px 0px rgba(0,0,0,0.1), 0px 1px 2px -1px rgba(0,0,0,0.1)',
            md: '0px 2px 4px -2px rgba(0,0,0,0.1), 0px 4px 6px -1px rgba(0,0,0,0.1)',
            lg: '0px 4px 6px -4px rgba(0,0,0,0.1), 0px 10px 15px -3px rgba(0,0,0,0.1)',
            xl: '0px 8px 10px -6px rgba(0,0,0,0.1), 0px 4px 4px 0px rgba(0,0,0,0.25)',
            '2xl': '0px 25px 50px -12px rgba(0,0,0,0.25)',
          },
          fontSize: {
            'h1-normal': [
              '56px',
              {
                lineHeight: '1.214286',
                fontWeight: '400',
              },
            ],
            'h1-medium': [
              '56px',
              {
                lineHeight: '1.214286',
                fontWeight: '500',
              },
            ],
            'h1-semibold': [
              '56px',
              {
                lineHeight: '1.214286',
                fontWeight: '600',
              },
            ],
            'h1-bold': [
              '56px',
              {
                lineHeight: '1.214286',
                fontWeight: '700',
              },
            ],
            'h1-normal-mobile': [
              '40px',
              {
                lineHeight: '1.25',
                fontWeight: '400',
              },
            ],
            'h1-medium-mobile': [
              '40px',
              {
                lineHeight: '1.25',
                fontWeight: '500',
              },
            ],
            'h1-semibold-mobile': [
              '40px',
              {
                lineHeight: '1.25',
                fontWeight: '600',
              },
            ],
            'h1-bold-mobile': [
              '40px',
              {
                lineHeight: '1.25',
                fontWeight: '700',
              },
            ],
            'h2-normal': [
              '48px',
              {
                lineHeight: '1.208333',
                fontWeight: '400',
              },
            ],
            'h2-medium': [
              '48px',
              {
                lineHeight: '1.208333',
                fontWeight: '500',
              },
            ],
            'h2-semibold': [
              '48px',
              {
                lineHeight: '1.208333',
                fontWeight: '600',
              },
            ],
            'h2-bold': [
              '48px',
              {
                lineHeight: '1.208333',
                fontWeight: '700',
              },
            ],
            'h2-normal-mobile': [
              '32px',
              {
                lineHeight: '1.3125',
                fontWeight: '400',
              },
            ],
            'h2-medium-mobile': [
              '32px',
              {
                lineHeight: '1.3125',
                fontWeight: '500',
              },
            ],
            'h2-semibold-mobile': [
              '32px',
              {
                lineHeight: '1.3125',
                fontWeight: '600',
              },
            ],
            'h2-bold-mobile': [
              '32px',
              {
                lineHeight: '1.3125',
                fontWeight: '700',
              },
            ],
            'h3-normal': [
              '40px',
              {
                lineHeight: '1.2',
                fontWeight: '400',
              },
            ],
            'h3-medium': [
              '40px',
              {
                lineHeight: '1.2',
                fontWeight: '500',
              },
            ],
            'h3-semibold': [
              '40px',
              {
                lineHeight: '1.2',
                fontWeight: '600',
              },
            ],
            'h3-bold': [
              '40px',
              {
                lineHeight: '1.2',
                fontWeight: '700',
              },
            ],
            'h3-normal-mobile': [
              '28px',
              {
                lineHeight: '1.357143',
                fontWeight: '400',
              },
            ],
            'h3-medium-mobile': [
              '28px',
              {
                lineHeight: '1.357143',
                fontWeight: '500',
              },
            ],
            'h3-semibold-mobile': [
              '28px',
              {
                lineHeight: '1.357143',
                fontWeight: '600',
              },
            ],
            'h3-bold-mobile': [
              '28px',
              {
                lineHeight: '1.357143',
                fontWeight: '700',
              },
            ],
            'h4-normal': [
              '32px',
              {
                lineHeight: '1.25',
                fontWeight: '400',
              },
            ],
            'h4-medium': [
              '32px',
              {
                lineHeight: '1.25',
                fontWeight: '500',
              },
            ],
            'h4-semibold': [
              '32px',
              {
                lineHeight: '1.25',
                fontWeight: '600',
              },
            ],
            'h4-bold': [
              '32px',
              {
                lineHeight: '1.25',
                fontWeight: '700',
              },
            ],
            'h4-normal-mobile': [
              '24px',
              {
                lineHeight: '1.416667',
                fontWeight: '400',
              },
            ],
            'h4-medium-mobile': [
              '24px',
              {
                lineHeight: '1.416667',
                fontWeight: '500',
              },
            ],
            'h4-semibold-mobile': [
              '24px',
              {
                lineHeight: '1.416667',
                fontWeight: '600',
              },
            ],
            'h4-bold-mobile': [
              '24px',
              {
                lineHeight: '1.416667',
                fontWeight: '700',
              },
            ],
            'h5-normal': [
              '24px',
              {
                lineHeight: '1.25',
                fontWeight: '400',
              },
            ],
            'h5-medium': [
              '24px',
              {
                lineHeight: '1.25',
                fontWeight: '500',
              },
            ],
            'h5-semibold': [
              '24px',
              {
                lineHeight: '1.25',
                fontWeight: '600',
              },
            ],
            'h5-bold': [
              '24px',
              {
                lineHeight: '1.25',
                fontWeight: '700',
              },
            ],
            'h5-normal-mobile': [
              '22px',
              {
                lineHeight: '1.454545',
                fontWeight: '400',
              },
            ],
            'h5-medium-mobile': [
              '22px',
              {
                lineHeight: '1.454545',
                fontWeight: '500',
              },
            ],
            'h5-semibold-mobile': [
              '22px',
              {
                lineHeight: '1.454545',
                fontWeight: '600',
              },
            ],
            'h5-bold-mobile': [
              '22px',
              {
                lineHeight: '1.454545',
                fontWeight: '700',
              },
            ],
            'body1-normal': [
              '22px',
              {
                lineHeight: '1.5',
                fontWeight: '400',
              },
            ],
            'body1-medium': [
              '22px',
              {
                lineHeight: '1.5',
                fontWeight: '500',
              },
            ],
            'body1-semibold': [
              '22px',
              {
                lineHeight: '1.5',
                fontWeight: '600',
              },
            ],
            'body1-bold': [
              '22px',
              {
                lineHeight: '1.5',
                fontWeight: '700',
              },
            ],
            'body1-normal-mobile': [
              '20px',
              {
                lineHeight: '1.5',
                fontWeight: '400',
              },
            ],
            'body1-medium-mobile': [
              '20px',
              {
                lineHeight: '1.5',
                fontWeight: '500',
              },
            ],
            'body1-semibold-mobile': [
              '20px',
              {
                lineHeight: '1.5',
                fontWeight: '600',
              },
            ],
            'body1-bold-mobile': [
              '20px',
              {
                lineHeight: '1.5',
                fontWeight: '700',
              },
            ],
            'body2-normal': [
              '20px',
              {
                lineHeight: '1.5',
                fontWeight: '400',
              },
            ],
            'body2-medium': [
              '20px',
              {
                lineHeight: '1.5',
                fontWeight: '500',
              },
            ],
            'body2-semibold': [
              '20px',
              {
                lineHeight: '1.5',
                fontWeight: '600',
              },
            ],
            'body2-bold': [
              '20px',
              {
                lineHeight: '1.5',
                fontWeight: '700',
              },
            ],
            'body2-normal-mobile': [
              '18px',
              {
                lineHeight: '1.5',
                fontWeight: '400',
              },
            ],
            'body2-medium-mobile': [
              '18px',
              {
                lineHeight: '1.5',
                fontWeight: '500',
              },
            ],
            'body2-semibold-mobile': [
              '18px',
              {
                lineHeight: '1.5',
                fontWeight: '600',
              },
            ],
            'body2-bold-mobile': [
              '18px',
              {
                lineHeight: '1.5',
                fontWeight: '700',
              },
            ],
            'body3-normal': [
              '18px',
              {
                lineHeight: '1.5',
                fontWeight: '400',
              },
            ],
            'body3-medium': [
              '18px',
              {
                lineHeight: '1.5',
                fontWeight: '500',
              },
            ],
            'body3-semibold': [
              '18px',
              {
                lineHeight: '1.5',
                fontWeight: '600',
              },
            ],
            'body3-bold': [
              '18px',
              {
                lineHeight: '1.5',
                fontWeight: '700',
              },
            ],
            'body3-normal-mobile': [
              '16px',
              {
                lineHeight: '1.5',
                fontWeight: '400',
              },
            ],
            'body3-medium-mobile': [
              '16px',
              {
                lineHeight: '1.5',
                fontWeight: '500',
              },
            ],
            'body3-semibold-mobile': [
              '16px',
              {
                lineHeight: '1.5',
                fontWeight: '600',
              },
            ],
            'body3-bold-mobile': [
              '16px',
              {
                lineHeight: '1.5',
                fontWeight: '700',
              },
            ],
            'body4-normal': [
              '16px',
              {
                lineHeight: '1.5',
                fontWeight: '400',
              },
            ],
            'body4-medium': [
              '16px',
              {
                lineHeight: '1.5',
                fontWeight: '500',
              },
            ],
            'body4-semibold': [
              '16px',
              {
                lineHeight: '1.5',
                fontWeight: '600',
              },
            ],
            'body4-bold': [
              '16px',
              {
                lineHeight: '1.5',
                fontWeight: '700',
              },
            ],
            'body4-normal-mobile': [
              '14px',
              {
                lineHeight: '1.571429',
                fontWeight: '400',
              },
            ],
            'body4-medium-mobile': [
              '14px',
              {
                lineHeight: '1.571429',
                fontWeight: '500',
              },
            ],
            'body4-semibold-mobile': [
              '14px',
              {
                lineHeight: '1.571429',
                fontWeight: '600',
              },
            ],
            'body4-bold-mobile': [
              '14px',
              {
                lineHeight: '1.571429',
                fontWeight: '700',
              },
            ],
            'body5-normal': [
              '14px',
              {
                lineHeight: '1.571429',
                fontWeight: '400',
              },
            ],
            'body5-medium': [
              '14px',
              {
                lineHeight: '1.571429',
                fontWeight: '500',
              },
            ],
            'body5-semibold': [
              '14px',
              {
                lineHeight: '1.571429',
                fontWeight: '600',
              },
            ],
            'body5-bold': [
              '14px',
              {
                lineHeight: '1.571429',
                fontWeight: '700',
              },
            ],
            'body5-normal-mobile': [
              '12px',
              {
                lineHeight: '1.5',
                fontWeight: '400',
              },
            ],
            'body5-medium-mobile': [
              '12px',
              {
                lineHeight: '1.5',
                fontWeight: '500',
              },
            ],
            'body5-semibold-mobile': [
              '12px',
              {
                lineHeight: '1.5',
                fontWeight: '600',
              },
            ],
            'body5-bold-mobile': [
              '12px',
              {
                lineHeight: '1.5',
                fontWeight: '700',
              },
            ],
            'body6-normal': [
              '12px',
              {
                lineHeight: '1.5',
                fontWeight: '400',
              },
            ],
            'body6-medium': [
              '12px',
              {
                lineHeight: '1.5',
                fontWeight: '500',
              },
            ],
            'body6-semibold': [
              '12px',
              {
                lineHeight: '1.5',
                fontWeight: '600',
              },
            ],
            'body6-bold': [
              '12px',
              {
                lineHeight: '1.5',
                fontWeight: '700',
              },
            ],
            'body6-normal-mobile': [
              '10px',
              {
                lineHeight: '1.6',
                fontWeight: '400',
              },
            ],
            'body6-medium-mobile': [
              '10px',
              {
                lineHeight: '1.6',
                fontWeight: '500',
              },
            ],
            'body6-semibold-mobile': [
              '10px',
              {
                lineHeight: '1.6',
                fontWeight: '600',
              },
            ],
            'body6-bold-mobile': [
              '10px',
              {
                lineHeight: '1.6',
                fontWeight: '700',
              },
            ],
          },
        },
      },
    },
  },
}
