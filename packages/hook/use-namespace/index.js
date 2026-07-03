export const defaultNamespace = 'a'

export const useNamespace = (block) => {
    const namespace = defaultNamespace
    return {
        namespace
    }
}

const _bem = (namespace, block, blockSuffix, element, modifier, modifierValue) => {

    let className = `${namespace}-${block}`
}