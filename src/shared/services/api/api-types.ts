export interface paths {
  '/api/v1/attachments/images/presign/': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    /** S3 upload link */
    get: {
      parameters: {
        query: {
          type: string
          filename: string
        }
        header?: never
        path?: never
        cookie?: never
      }
      requestBody?: never
      responses: {
        /** @description successful */
        200: {
          headers: Record<string, unknown>
          content: {
            'application/json': {
              fields?: {
                key: string
                'Content-Disposition': string
                'Content-Type': string
                policy: string
                'x-amz-credential': string
                'x-amz-algorithm': string
                'x-amz-date': string
                'x-amz-signature': string
              }
              headers?: Record<string, never>
              method?: string
              url?: string
            }
          }
        }
      }
    }
    put?: never
    post?: never
    delete?: never
    options?: never
    head?: never
    patch?: never
    trace?: never
  }
  '/api/v1/users/email_verification': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    get?: never
    put?: never
    /**
     * Email verification
     * @description Email verification
     */
    post: {
      parameters: {
        query?: never
        header?: never
        path?: never
        cookie?: never
      }
      requestBody: {
        content: {
          'application/json': {
            email_confirmation_code: string
          }
        }
      }
      responses: {
        /** @description successful */
        200: {
          headers: Record<string, unknown>
          content: {
            'application/json': {
              user: components['schemas']['user']
            }
          }
        }
        /** @description unauthorized */
        401: {
          headers: Record<string, unknown>
          content: {
            'application/json': unknown
          }
        }
        /** @description unprocessable entity */
        422: {
          headers: Record<string, unknown>
          content: {
            'application/json': unknown
          }
        }
      }
    }
    delete?: never
    options?: never
    head?: never
    patch?: never
    trace?: never
  }
  '/api/v1/users/forgot_password/reset_password': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    get?: never
    put?: never
    /**
     * Forgot password
     * @description Reset Password
     */
    post: {
      parameters: {
        query?: never
        header?: never
        path?: never
        cookie?: never
      }
      requestBody: {
        content: {
          'application/json': {
            token: string
            password: string
          }
        }
      }
      responses: {
        /** @description successful */
        200: {
          headers: Record<string, unknown>
          content?: never
        }
      }
    }
    delete?: never
    options?: never
    head?: never
    patch?: never
    trace?: never
  }
  '/api/v1/users/forgot_password/send_email': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    get?: never
    put?: never
    /**
     * Forgot password
     * @description Forgot password
     */
    post: {
      parameters: {
        query?: never
        header?: never
        path?: never
        cookie?: never
      }
      requestBody: {
        content: {
          'application/json': {
            email: string
          }
        }
      }
      responses: {
        /** @description successful */
        200: {
          headers: Record<string, unknown>
          content?: never
        }
      }
    }
    delete?: never
    options?: never
    head?: never
    patch?: never
    trace?: never
  }
  '/api/v1/users/forgot_password/validate_code': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    get?: never
    put?: never
    /**
     * Forgot password
     * @description Validate Code
     */
    post: {
      parameters: {
        query?: never
        header?: never
        path?: never
        cookie?: never
      }
      requestBody: {
        content: {
          'application/json': {
            email: string
            reset_password_code: string
          }
        }
      }
      responses: {
        /** @description successful */
        200: {
          headers: Record<string, unknown>
          content: {
            'application/json': {
              token: string
            }
          }
        }
        /** @description unsuccessfully */
        422: {
          headers: Record<string, unknown>
          content: {
            'application/json': unknown
          }
        }
      }
    }
    delete?: never
    options?: never
    head?: never
    patch?: never
    trace?: never
  }
  '/api/v1/users/phone_verifications/resend_code': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    get?: never
    put?: never
    /**
     * Resend Phone Verification Code
     * @description Phone Verification
     */
    post: {
      parameters: {
        query?: never
        header?: never
        path?: never
        cookie?: never
      }
      requestBody?: never
      responses: {
        /** @description successful */
        200: {
          headers: Record<string, unknown>
          content?: never
        }
      }
    }
    delete?: never
    options?: never
    head?: never
    patch?: never
    trace?: never
  }
  '/api/v1/users/phone_verifications/send_code': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    get?: never
    put?: never
    /**
     * Send Phone Verification Code
     * @description Phone Verification
     */
    post: {
      parameters: {
        query?: never
        header?: never
        path?: never
        cookie?: never
      }
      requestBody: {
        content: {
          'application/json': {
            phone_number: string
          }
        }
      }
      responses: {
        /** @description successful */
        200: {
          headers: Record<string, unknown>
          content?: never
        }
      }
    }
    delete?: never
    options?: never
    head?: never
    patch?: never
    trace?: never
  }
  '/api/v1/users/phone_verifications/verify': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    get?: never
    put?: never
    /**
     * verify Phone Number
     * @description Phone Verification
     */
    post: {
      parameters: {
        query?: never
        header?: never
        path?: never
        cookie?: never
      }
      requestBody: {
        content: {
          'application/json': {
            phone_confirmation_code: string
          }
        }
      }
      responses: {
        /** @description successful */
        200: {
          headers: Record<string, unknown>
          content: {
            'application/json': {
              user: components['schemas']['user']
            }
          }
        }
        /** @description unprocessable entity */
        422: {
          headers: Record<string, unknown>
          content: {
            'application/json': unknown
          }
        }
      }
    }
    delete?: never
    options?: never
    head?: never
    patch?: never
    trace?: never
  }
  '/api/v1/users/profile': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    /**
     * Profile details
     * @description Profile details
     */
    get: {
      parameters: {
        query?: never
        header?: never
        path?: never
        cookie?: never
      }
      requestBody?: never
      responses: {
        /** @description successful */
        200: {
          headers: Record<string, unknown>
          content: {
            'application/json': {
              user: components['schemas']['user']
            }
          }
        }
      }
    }
    /**
     * Update profile
     * @description Update profile
     */
    put: {
      parameters: {
        query?: never
        header?: never
        path?: never
        cookie?: never
      }
      requestBody?: {
        content: {
          'application/json': {
            profile?: {
              first_name: string
              last_name: string
              phone_number: string
            }
          }
        }
      }
      responses: {
        /** @description successful */
        200: {
          headers: Record<string, unknown>
          content: {
            'application/json': {
              user: components['schemas']['user']
            }
          }
        }
      }
    }
    post?: never
    /**
     * Delete profile
     * @description Delete profile
     */
    delete: {
      parameters: {
        query?: never
        header?: never
        path?: never
        cookie?: never
      }
      requestBody: {
        content: {
          'application/json': {
            deletion_reason_attributes: {
              text?: string
            }
          }
        }
      }
      responses: {
        /** @description successful */
        200: {
          headers: Record<string, unknown>
          content: {
            'application/json': {
              user: components['schemas']['user']
            }
          }
        }
      }
    }
    options?: never
    head?: never
    patch?: never
    trace?: never
  }
  '/api/v1/users/resend_email_verification': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    get?: never
    put?: never
    /**
     * Resend email verification
     * @description Resend email verification
     */
    post: {
      parameters: {
        query?: never
        header?: never
        path?: never
        cookie?: never
      }
      requestBody?: never
      responses: {
        /** @description successful */
        200: {
          headers: Record<string, unknown>
          content?: never
        }
      }
    }
    delete?: never
    options?: never
    head?: never
    patch?: never
    trace?: never
  }
  '/api/v1/users/sign_in/with_email': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    get?: never
    put?: never
    /** Authenticate user */
    post: {
      parameters: {
        query?: never
        header?: never
        path?: never
        cookie?: never
      }
      requestBody: {
        content: {
          'application/json': {
            email: string
            password: string
          }
        }
      }
      responses: {
        /** @description successful */
        200: {
          headers: Record<string, unknown>
          content: {
            'application/json': {
              token: string
            }
          }
        }
      }
    }
    delete?: never
    options?: never
    head?: never
    patch?: never
    trace?: never
  }
  '/api/v1/users/sign_up/with_email': {
    parameters: {
      query?: never
      header?: never
      path?: never
      cookie?: never
    }
    get?: never
    put?: never
    /**
     * Create User
     * @description Sign Up
     */
    post: {
      parameters: {
        query?: never
        header?: never
        path?: never
        cookie?: never
      }
      requestBody: {
        content: {
          'application/json': {
            email: string
            password: string
            password_confirmation: string
            first_name: string
            last_name: string
          }
        }
      }
      responses: {
        /** @description successful */
        200: {
          headers: Record<string, unknown>
          content: {
            'application/json': {
              token: string
            }
          }
        }
      }
    }
    delete?: never
    options?: never
    head?: never
    patch?: never
    trace?: never
  }
}
export type webhooks = Record<string, never>
export interface components {
  schemas: {
    user: {
      id: string
      /** @enum {string} */
      type: 'user'
      email: string
      firstName: string
      lastName: string
      phoneNumber?: string | null
      emailConfirmed: boolean
      phoneNumberConfirmed?: boolean
    }
    location: {
      id: string
      latitude: number
      longitude: number
    }
    address: {
      id: string
      buildNumber: string
      city: string
      country: string
      postCode: string
      street: string
    }
    image: {
      id: string
      imageUrl: string
    }
    amenity: {
      id: string
      title: string
    }
    calendar: {
      /** Format: date */
      bookingDate: string
      bookingSlot: string
    }
    pagination: {
      total: number
      pages: number
      next?: number | null
      prev?: number | null
    }
  }
  responses: never
  parameters: never
  requestBodies: never
  headers: never
  pathItems: never
}
export type $defs = Record<string, never>
export type operations = Record<string, never>
