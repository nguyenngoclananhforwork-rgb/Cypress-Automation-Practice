export default{
    getDynamicAliasName(action){
        return `${action}_${new Date().getTime()}`
    }
}