export interface RegistryAuthentication {

}

export interface RegistryConnection {
    /** Connection name */
    name: string,

    /** Connection url e.g. https://quay.io/ */
    url: string,

    /** Authentication details */
    authentication: RegistryAuthentication,

    namespace: string[],

    repositories: string[],
}