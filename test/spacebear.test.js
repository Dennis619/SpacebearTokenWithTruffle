const Spacebear = artifacts.require("Spacebear");

contract("Spacebear-Test",(accounts)=>{
    let spacebearInstance;

    beforeEach(async () => {
        // Deploy a fresh instance for each test to ensure clean state
        spacebearInstance = await Spacebear.new(accounts[0]);
    });

    it("Should credit an NFT to a specific account", async()=>{
        // const spacebearInstance = await Spacebear.deployed();

        await spacebearInstance.safeMint(accounts[1], "spacebear_1.json", { from: accounts[0] });

        assert.equal(await spacebearInstance.ownerOf(0), accounts[1], "Owner does not matche the minter!!");

        // const tokenURL = await spacebearInstance.tokenURI(0);
        // const expectedURL = "https://www.ethereum-blockchain-developer.com/2022-06-nft-truffle-hardhat-foundry/nftdata/spacebear_1.json";
        // console.log("TokenURL is: ", tokenURL);
        // assert.equal(tokenURL, expectedURL, "Token URI does not match expected value");
    });

    it("Should return the token url", async()=>{
        const tokenURL = await spacebearInstance.tokenURI(web3.utils.toBN("0"));
        const expectedURL = "https://www.ethereum-blockchain-developer.com/2022-06-nft-truffle-hardhat-foundry/nftdata/spacebear_1.json";
        console.log("TokenURL is: ", tokenURL);
        assert.equal(tokenURL, expectedURL, "Token URI does not match expected value");
    });
})