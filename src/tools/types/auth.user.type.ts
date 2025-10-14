// Types for FusionAuth User in auth.controller.ts

export interface fusionRetrieveUserResponse {
    message: string
    User: User
}

export interface User {
    Fusion: {
        active: boolean
        connectorId: string
        // data: Data
        email: string
        encryptionScheme: string
        factor: number
        firstName: string
        id: string
        imageUrl: string
        insertInstant: number
        lastLoginInstant: number
        lastName: string
        lastUpdateInstant: number
        memberships: any[]
        mobilePhone: string
        passwordChangeRequired: boolean
        passwordLastUpdateInstant: number
        preferredLanguages: any[]
        registrations: Registration[]
        tenantId: string
        twoFactor: TwoFactor
        uniqueUsername: string
        username: string
        usernameStatus: string
        verified: boolean
        verifiedInstant: number
    }
}

export interface Registration {
  applicationId: string
//   data: Data2
  id: string
  insertInstant: number
  lastLoginInstant: number
  lastUpdateInstant: number
  preferredLanguages: any[]
  roles: any[]
//   tokens: Tokens
  usernameStatus: string
  verified: boolean
  verifiedInstant: number
}


export interface TwoFactor {
  methods: any[]
  recoveryCodes: any[]
}