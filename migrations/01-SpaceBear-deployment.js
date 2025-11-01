const Spacebear = artifacts.require("Spacebear");

module.exports = async function (deployer, network, accounts) {
  await deployer.deploy(Spacebear, accounts[0]); 
};

/* if you want to access the available networks and accounts you can use
module.exports = function (deployer, network, accounts){
console.log(network, accounts);
    deployer.deploy(Spacebear);
};
*/

/* if you have constructor arguments pass them this way
module.exports = function (deployer){
    deployer.deploy(Spacebear, arg1, arg2, arg3);
};
*/

/* if you want to pass in extra params such as gas price etc, you can add them after the arguments
module.exports = function (deployer){
    deployer.deploy(Spacebear, arg1, arg2, arg3, {from: ..., gas: ...});
};
*/