const INDENT = 20;
const OFFSET = 3;
const TREE_OFFSET = 10;
const SIZE_X = 340;
const SIZE_Y = 136;
const SIZE_Y_FOCUSED = 250;
const SCROLLBAR_WIDTH = 20;
let Z_INDEX; //assigned in main
const TILE_SIZE = 16;
const FNV_MASK = 0xffffffffffffffffn;
const FNV_OFFSET = 0xcbf29ce484222325n;
const FNV_PRIME = 0x100000001b3n;
const GAME_DATA_ENDPOINT = "https://awbw.amarriner.com/api/game/fetch_game_viewer_data.php";
const REPLAY_DATA_ENDPOINT = "https://awbw.amarriner.com/api/game/load_replay.php";
const GAME_DISPLAY_ENDPOINT = "https://awbw.amarriner.com/game.php";
const SESSION_DATA_KEY = "calc-plus-data";
const CURRENT_VERSION = "1.4.1";

//TODO better data import solution
const TERRAIN_SIGNATURES = {
    "05bcc9b425d146da": "acidrainairport", "591a0e4e3ce803c0": "acidrainairport", "217481a7f96bbafd": "acidrainairport", "a5521d62fdb319e4": "acidrainairport", "b83992c2865b03a7": "acidrainairport", "0d5df97b37970a9d": "acidrainairport",
    "d99c6e4a89a306e5": "acidrainbase", "037b48f9910fa6a3": "acidrainbase", "d42a6aa050c7e510": "acidrainbase", "f5b5d3bb51d4cd37": "acidrainbase", "3b3488e8d7ed7f1b": "acidrainbase", "6ddc6113b3f91b10": "acidrainbase",
    "1b5cef9131d6a670": "acidraincity", "efa90a09e235b80f": "acidraincity", "e11e8cfc67b8c630": "acidraincity", "66033dda5fa04bdd": "acidraincity", "d4abd521bf3df72d": "acidraincity", "75e0e6a167393186": "acidraincity",
    "aa271524df640646": "acidraincomtower", "9aad6995a7bdbc1a": "acidraincomtower", "0f6258b97af8ae5e": "acidraincomtower", "8601ad0a9c729dd4": "acidraincomtower", "25b3ec84a00740d8": "acidraincomtower", "558ea7515ac4e830": "acidraincomtower",
    "bc96fc17872127a2": "acidrainhq", "a8df18b5cfdbd754": "acidrainhq", "5a167f893b858478": "acidrainhq", "2fbcb51e18f66128": "acidrainhq", "d8bd12a9cea8758c": "acidrainhq", "751ff428caabf128": "acidrainhq",
    "0ca638ddac48f056": "acidrainlab", "99133426bc5119a9": "acidrainlab", "cabc2f45232a7b8d": "acidrainlab", "e12e8ccae4511dc2": "acidrainlab", "7c8b1c12c9342ade": "acidrainlab", "f19396bab736784d": "acidrainlab",
    "b6c1469936d60229": "acidrainport", "333d65e68c8abc18": "acidrainport", "5e04871cf9d6e0a1": "acidrainport", "3554ff677fb02270": "acidrainport", "5e9f24a924216e57": "acidrainport", "e48260946fec47be": "acidrainport",
    "61c966e571be2d0a": "amberblossomairport", "22063ea491362890": "amberblossomairport", "80e3dd172abe4e6d": "amberblossomairport", "4ec722407154e22c": "amberblossomairport", "f0235f75e2dded0b": "amberblossomairport", "7dfa237bae130fd5": "amberblossomairport",
    "6a05d8c324b191f5": "amberblossombase", "d33a7a2721f04bb3": "amberblossombase", "bcbddbb8fe14abc0": "amberblossombase", "8544885a89d9e126": "amberblossombase", "cda23f5e053bbc9e": "amberblossombase", "f3552a1c5c1491d9": "amberblossombase",
    "95572e556fb88940": "amberblossomcity", "38f019044a280cdf": "amberblossomcity", "52c1e7f8f7b45190": "amberblossomcity", "34e4761cd1cc20f1": "amberblossomcity", "04b4823745949f6d": "amberblossomcity", "5cd3e90c6dda4efa": "amberblossomcity",
    "d61f4925773c39e6": "amberblossomcomtower", "949a86ba6698402a": "amberblossomcomtower", "93810fbca736894e": "amberblossomcomtower", "128c7ecd838e44e3": "amberblossomcomtower", "d8a55562a3631317": "amberblossomcomtower", "b801df4b4ee933a7": "amberblossomcomtower",
    "a1ffbeb1f4dc306d": "amberblossomhq", "f7d929c0e905cfcd": "amberblossomhq", "0915f5310f1d8f7d": "amberblossomhq", "ab1881115c5abedf": "amberblossomhq", "c44a2a72c60b8cb7": "amberblossomhq", "b66dc974356827af": "amberblossomhq",
    "652f94f110a44626": "amberblossomlab", "c30ba92344787ca9": "amberblossomlab", "39be40fc939a70fd": "amberblossomlab", "0c0374bb2419c3aa": "amberblossomlab", "590987197e206806": "amberblossomlab", "73b0926e65887645": "amberblossomlab",
    "a2ff54c50ac95591": "amberblossomport", "57b83e0982dd93a0": "amberblossomport", "67df72e2070d3989": "amberblossomport", "42332f7efe673c14": "amberblossomport", "f449127dca404463": "amberblossomport", "50596400d1425896": "amberblossomport",
    "f2b70fac8c23524a": "azureasteroidairport", "aaef854355bd6be0": "azureasteroidairport", "21c76f379b36ce8d": "azureasteroidairport", "c2b9a820feaccbdb": "azureasteroidairport", "d5eb22f590a93ee8": "azureasteroidairport", "b7a9e9ddf1b27b1e": "azureasteroidairport",
    "cc1cf3dce1c7c8dd": "azureasteroidbase", "4921f6c8124ccabb": "azureasteroidbase", "bd31bc59bcb36f08": "azureasteroidbase", "f52551e3e74b7cc7": "azureasteroidbase", "873aba8e5eeb8413": "azureasteroidbase", "48dd0b25d0d655ec": "azureasteroidbase",
    "ad6de81cb2b9fac0": "azureasteroidcity", "36fd2ccb2f3b0c7f": "azureasteroidcity", "291dd58356edd4d0": "azureasteroidcity", "215d19d5e1d6398a": "azureasteroidcity", "402903dbaa1299ba": "azureasteroidcity", "8eead0ded9b53075": "azureasteroidcity",
    "b157688b21a3a11e": "azureasteroidcomtower", "d840704b2692a502": "azureasteroidcomtower", "d08cd63b8b2add16": "azureasteroidcomtower", "8c3ebf2fb0ddded0": "azureasteroidcomtower", "0dad24fe61a069ec": "azureasteroidcomtower", "6b6952dca2c3f1b8": "azureasteroidcomtower",
    "44a3e9bb4b9ddf0b": "azureasteroidhq", "91c91d935e762f3f": "azureasteroidhq", "39b04d2e25d0699d": "azureasteroidhq", "29f7d7fdd141a20d": "azureasteroidhq", "a9b2c0dce94b613a": "azureasteroidhq", "c58549080a43dfac": "azureasteroidhq",
    "94fab02b13d4a826": "azureasteroidlab", "593e8b2aeeb6f909": "azureasteroidlab", "5664991dc493368d": "azureasteroidlab", "c36021722f94ab74": "azureasteroidlab", "595280bf475f116c": "azureasteroidlab", "c221fc5e50e61297": "azureasteroidlab",
    "24d7d123c3946541": "azureasteroidport", "d3333d2d247c2930": "azureasteroidport", "5081cbf819d1a479": "azureasteroidport", "5db141150977a583": "azureasteroidport", "6116611fc174e7d4": "azureasteroidport", "a1bdbc3f585152ed": "azureasteroidport",
    "9360bd4a7cfa066a": "blackholeairport", "93ca8e06445add40": "blackholeairport", "ab16da1c35a5bcad": "blackholeairport", "57f44e21ca8e3637": "blackholeairport", "3d5d61471c2c8650": "blackholeairport", "27fc451a278ab5ee": "blackholeairport",
    "b607117b53d990dd": "blackholebase", "c2207c08f3110a5b": "blackholebase", "16aea6593f8ac8e8": "blackholebase", "06e90e292be2723d": "blackholebase", "e6a8556415698d85": "blackholebase", "00a1946364252152": "blackholebase",
    "3419f1f360c56a38": "blackholecity", "9d6ab2cc110b8f97": "blackholecity", "46c473d996cf5088": "blackholecity", "59fa8acbcf09af4a": "blackholecity", "a9fc9cc52cde541e": "blackholecity", "6453ab53511ea729": "blackholecity",
    "3c56faf2f9ed04e6": "blackholecomtower", "648520f620ebed1a": "blackholecomtower", "6105773624c0d7be": "blackholecomtower", "63c1a54046e176bb": "blackholecomtower", "b9d91c128a130cb7": "blackholecomtower", "b5e0323ffee8d53b": "blackholecomtower",
    "72dfca2f0a88f071": "blackholehq", "879d10799c7364cc": "blackholehq", "2c091f02b6276358": "blackholehq", "e295f5a0b0903da8": "blackholehq", "c86929380022ad14": "blackholehq", "6894338e41406a90": "blackholehq",
    "f177bd2396b5f92e": "blackholelab", "4c35c5b90747bf61": "blackholelab", "1a5448ea51d0cb75": "blackholelab", "ee723456bb4817a5": "blackholelab", "b2f71b170b52a0d5": "blackholelab", "4f0b79c7f785cd42": "blackholelab",
    "1ffff91d5e798761": "blackholeport", "4e4c553ea98402a0": "blackholeport", "1de5f1509b168a19": "blackholeport", "9c4b043a799938c3": "blackholeport", "4698f3bc73388908": "blackholeport", "8f800b1c45c22a91": "blackholeport",
    "80cec042efa9a442": "bluemoonairport", "cbe488105a27c268": "bluemoonairport", "d368a2a373e5ee35": "bluemoonairport", "8815ed1990f88a17": "bluemoonairport", "4749abba8f6e7500": "bluemoonairport", "bddcbf552757831e": "bluemoonairport",
    "3df8041b89791f1d": "bluemoonbase", "c511aaa7517ff82b": "bluemoonbase", "6a430b48417fb3a8": "bluemoonbase", "56125767fd780ebe": "bluemoonbase", "598a7dfd8ed7e4a6": "bluemoonbase", "03119fed293c1c7d": "bluemoonbase",
    "3232149637e857f8": "bluemooncity", "854551887ec134d7": "bluemooncity", "fbe2beef5f407528": "bluemooncity", "546867eb40f41e0a": "bluemooncity", "0f86354c12cbbcae": "bluemooncity", "77a545c57b0d28c9": "bluemooncity",
    "64928f2c6e7bdc36": "bluemooncomtower", "e8545ad34086f23a": "bluemooncomtower", "b7231b88767adf8e": "bluemooncomtower", "298c77b25d6def6b": "bluemooncomtower", "19f9f560f9572047": "bluemooncomtower", "1bb2947c99b2a52b": "bluemooncomtower",
    "f7d415212c936bf5": "bluemoonhq", "127aedb0d68cec4d": "bluemoonhq",
    "9f7289f9285cf85e": "bluemoonlab", "59e70b4532f7f1b1": "bluemoonlab", "7562b02d109875b5": "bluemoonlab", "9c77eb5c5ffd7515": "bluemoonlab", "1a9cd6a913083455": "bluemoonlab", "4335d1acfb65feb2": "bluemoonlab",
    "0dc02c79da30ad09": "bluemoonport", "b0af4c974fd6a018": "bluemoonport", "9aecafbd7c759a71": "bluemoonport", "4aeb6b4601276913": "bluemoonport", "574743736e52b988": "bluemoonport", "a29ebf908cccd291": "bluemoonport",
    "fb63e726ccd67872": "browndesertairport", "a7f892d59f774e48": "browndesertairport", "f2b309fe53593665": "browndesertairport", "85509f057424f5ad": "browndesertairport", "01311c2c99f73526": "browndesertairport", "81126abb2f3e3d7c": "browndesertairport",
    "ec85e885713d9865": "browndesertbase", "61246189050c6d93": "browndesertbase", "5d6cd8fb892825f0": "browndesertbase", "040884397f490014": "browndesertbase", "6fd1da403bc6a984": "browndesertbase", "2f5d5a00cf1c596b": "browndesertbase",
    "569c9210c2603958": "browndesertcity", "5edfaf117b13bde7": "browndesertcity", "13df949a743e1568": "browndesertcity", "1a00ecf47eb01050": "browndesertcity", "ec33a0622c807478": "browndesertcity", "14a25fbae8fc9b97": "browndesertcity",
    "bca89cb34d85d92e": "browndesertcomtower", "42d2db698bde39b2": "browndesertcomtower", "12fb22a7614a8f46": "browndesertcomtower", "f4171b28ddee0e3d": "browndesertcomtower", "4d39ef65436cefed": "browndesertcomtower", "7c724072332b696d": "browndesertcomtower",
    "b8874cd79279b509": "browndeserthq", "9fdebbafa7a2b14e": "browndeserthq", "eba82c9127ade1fc": "browndeserthq", "b0de5563ece90807": "browndeserthq", "2690f8fb2c22e580": "browndeserthq", "846f1369e6bcd166": "browndeserthq",
    "ff603ea902c9b24e": "browndesertlab", "1c228464822c8bf1": "browndesertlab", "2601374a946fd315": "browndesertlab", "4403b0480b7ff747": "browndesertlab", "ed7099cf8a8505b3": "browndesertlab", "74f3c2fc7101d54c": "browndesertlab",
    "415f4b0f9c62aa09": "browndesertport", "d12778cc4625f388": "browndesertport", "3828034c95021d21": "browndesertport", "e8b19fab9810863d": "browndesertport", "a56d84281780d796": "browndesertport", "616d0fa80ee76d4b": "browndesertport",
    "7097a6a9a2d651ba": "cobalticeairport", "a0da5808ab637d20": "cobalticeairport", "e77fade242952b2d": "cobalticeairport", "34006f51ce9b807b": "cobalticeairport", "4287693714739a08": "cobalticeairport", "c66413695ad47b8a": "cobalticeairport",
    "4dc5d45c25a2542d": "cobalticebase", "6738c84421439c3b": "cobalticebase", "96d53f5b159e8048": "cobalticebase", "61f387d6568c8228": "cobalticebase", "5975623bac50c784": "cobalticebase", "96aa032ca18bdddf": "cobalticebase",
    "fe647a3786ab9218": "cobalticecity", "ea64c28c3b8867b7": "cobalticecity", "cb8bf4293cc919d8": "cobalticecity", "c4722b3aca2909c2": "cobalticecity", "d8e6e1898f0764fe": "cobalticecity", "6fbc7e021a654c35": "cobalticecity",
    "3cb7e7452dfd3f5e": "cobalticecomtower", "da43dadeb4077822": "cobalticecomtower", "9fdc9811beddc6e6": "cobalticecomtower", "091fb45f70e91267": "cobalticecomtower", "a3c68a0155b501b3": "cobalticecomtower", "10f76a49678866a7": "cobalticecomtower",
    "ff7eb8c4751ce3a8": "cobalticehq", "6c0569a88502f731": "cobalticehq", "c379d8765766bcb9": "cobalticehq", "f84575e10574c723": "cobalticehq", "f005e5136a3da6d3": "cobalticehq", "240bcfd92f3c9c53": "cobalticehq",
    "73742ef1f278b376": "cobalticelab", "c997759e13bc9a79": "cobalticelab", "a36dc38c899e4d1d": "cobalticelab", "bf554116b1d37dd9": "cobalticelab", "9b913f74635eeda5": "cobalticelab", "4ea2a2118f923596": "cobalticelab",
    "1b6f73da725bcaf1": "cobalticeport", "3fe40350e89d5410": "cobalticeport", "30dcfdd69c476609": "cobalticeport", "832a79b7b12b160b": "cobalticeport", "3b5a2ee499d2b088": "cobalticeport", "b30b958d67126579": "cobalticeport",
    "e628a6653b1a05bd": "criver", "2d662847bad49cb6": "criver", "03cebe9dd474bfe0": "criver",
    "cbf17824065e8c0d": "croad", "f39d573c3f67d803": "croad", "e42872abab1ee9bf": "croad",
    "68d39d04c284a67c": "epipeend", "9c23b404c63e1fc5": "epipeend", "5836bc14d12c2729": "epipeend", "6da27d6d16bdd705": "epipeend",
    "d33636a216712e10": "espipe", "3283193132b0e38e": "espipe", "53cd8edb6a80916b": "espipe", "b36a14815e3d5385": "espipe",
    "a51d72118f4c88dd": "esriver", "2ae7e01e85a867a3": "esriver", "5e9dde0520baa3a2": "esriver",
    "e68a7b81e7a02ddd": "esroad", "50d65145728865f3": "esroad", "b6568ce23388e54d": "esroad",
    "f9cc5df828dc4715": "eswriver", "92f806fbe573c2e2": "eswriver", "fbbfe4f01c5d43ee": "eswriver",
    "6906c32e7728cb5d": "eswroad", "9fae6a864c9fb8c6": "eswroad", "a1907d300a7bd3f2": "eswroad",
    "d0b11e534ec55fc2": "greenearthairport", "2e749f8b06a79a48": "greenearthairport", "7476d8e2f36fed35": "greenearthairport", "16fcc03ca2e68c37": "greenearthairport", "d0ffda2f6e777e50": "greenearthairport", "7b87264993c3443e": "greenearthairport",
    "e51264c5d2c9ae95": "greenearthbase", "fe22d5ddd3b58bc3": "greenearthbase", "63df496b82be6870": "greenearthbase", "21e129cc0d17a3fe": "greenearthbase", "c86a68cd431cf1aa": "greenearthbase", "61ffd962e91fdbb9": "greenearthbase",
    "6b922d7995d2dd10": "greenearthcity", "bbb4fce8058340af": "greenearthcity", "44da12a7ef075bb0": "greenearthcity", "143245b3fd97526a": "greenearthcity", "6c430836cda0e76e": "greenearthcity", "08f2bcc741abd899": "greenearthcity",
    "58ebe93a98ccbed6": "greenearthcomtower", "60d8b2bb4665ac9a": "greenearthcomtower", "e04b1f5bc0fdbd5e": "greenearthcomtower", "16a98591de693d73": "greenearthcomtower", "ac223b1a6f2bb2ff": "greenearthcomtower", "9e876e77099ee653": "greenearthcomtower",
    "2f4808dd3e567692": "greenearthhq", "a914c2324209f991": "greenearthhq", "2fa23d4501683256": "greenearthhq", "bec4eac6f8680b28": "greenearthhq", "c15090665ac64558": "greenearthhq", "7de65b6ba7058d57": "greenearthhq",
    "526d4b868dfd986e": "greenearthlab", "e7d685f90329f141": "greenearthlab", "d0fec6402f54fd45": "greenearthlab", "87147c505f905e75": "greenearthlab", "e4fcfd3610854595": "greenearthlab", "473ad6942292eea2": "greenearthlab",
    "61d30a5e47b83189": "greenearthport", "d822af4af7940da8": "greenearthport", "b6ba13cb715651f1": "greenearthport", "f1f2891f55ace423": "greenearthport", "5d5fd3f889d6a818": "greenearthport", "ee292c86ef7e8831": "greenearthport",
    "9e1fddcc901f2ad2": "greyskyairport", "fdb28d92d632e118": "greyskyairport", "f1e68c23793af3f5": "greyskyairport", "3a572c2e8de1a443": "greyskyairport", "3c2d38dc9e9cd8fc": "greyskyairport", "202512322ae74292": "greyskyairport",
    "2167d5b2055a85e5": "greyskybase", "992203b710722723": "greyskybase", "eae0f58e00c55c00": "greyskybase", "ad782d58ee9ebc56": "greyskybase", "1262e8fbcf519e42": "greyskybase", "dfe9dfc9f4a402b5": "greyskybase",
    "75cc1d21272408f0": "greyskycity", "2bf3906e0ac6feaf": "greyskycity", "2b6334a413541490": "greyskycity", "2d95764378e71086": "greyskycity", "31a126722089de12": "greyskycity", "8be51188ee8a1605": "greyskycity",
    "ce05aa76e4d6ff76": "greyskycomtower", "149f4e4c0b4e299a": "greyskycomtower", "bb102111e384e04e": "greyskycomtower", "0b8fc2a38575014e": "greyskycomtower", "9ff0c7f5cde3ec02": "greyskycomtower", "06088163043dc516": "greyskycomtower",
    "7e57051d2440bd52": "greyskyhq", "b7301592cadbc055": "greyskyhq", "98cc2b22b66fb045": "greyskyhq", "c253cd8cab721016": "greyskyhq", "8695828faa7e1daa": "greyskyhq", "0d06c7e0785c85ce": "greyskyhq",
    "fc240af6729e9786": "greyskylab", "b4e5a3fb2e9b5c39": "greyskylab", "37311b2733ba99cd": "greyskylab", "573317bff1da1561": "greyskylab", "d5db6abcaa89c8fd": "greyskylab", "eac78e6adf0dd46e": "greyskylab",
    "3d489996a8661339": "greyskyport", "476163d40ef82378": "greyskyport", "b32ab48187c743e1": "greyskyport", "b8d9e821494c1bcf": "greyskyport", "86c7f63322be629c": "greyskyport", "37f48e43b85d28cd": "greyskyport",
    "039963f48d35e73d": "hbridge", "7ae27b7bf46a875b": "hbridge", "45f7ea50af5df907": "hbridge",
    "4c8a1390770ecfba": "hpipe", "65bbd0616fa20a65": "hpipe", "b0098b7b5acd5a36": "hpipe", "e643c3e69d25043d": "hpipe",
    "0294e558ae085890": "hpiperubble", "fcad0f941c830ca2": "hpiperubble", "da4ff0495912bd88": "hpiperubble", "64e8d25b00dc7ef5": "hpiperubble",
    "0cbed89a5be9939c": "hpipeseam", "358e4595ffb3fbb9": "hpipeseam", "21fdb11ce8cd13d1": "hpipeseam", "4be8de27ba7f522d": "hpipeseam",
    "8d1622c1fad0295d": "hriver", "a46ea2df50569573": "hriver", "bdd4e75b33fa200e": "hriver",
    "4dfb809d7ce99bb5": "hroad", "7b6591465a987adc": "hroad", "6794f72cd830ac74": "hroad",
    "8e058691899fda2d": "hshoal", "4cb25651e3aaa72b": "hshoal", "126295cfa80203c8": "hshoal",
    "26fb151d639d37ad": "hshoaln", "498e92cf126ebce5": "hshoaln", "bf9ec281ca11835d": "hshoaln",
    "8e132fa2e6040fdc": "jadesunairport", "f615c5d36d5128b2": "jadesunairport", "848438e3a6bfc057": "jadesunairport", "96c4dd29c5504299": "jadesunairport", "063dd02e4d1aea36": "jadesunairport", "3e439a989f3fc6b8": "jadesunairport",
    "6bf12fe8bd853ddf": "jadesunbase", "8f4126da843efad1": "jadesunbase", "3b3ae0b116616286": "jadesunbase", "f8b76774968a83cf": "jadesunbase", "5e22a61dea135757": "jadesunbase", "58389f326ae4d850": "jadesunbase",
    "f8be32c048a9221f": "jadesuncity", "fb9daba2e2b29924": "jadesuncity", "62779f40f7d84d8b": "jadesuncity", "ccb35c8c871eb234": "jadesuncity", "11d5fe741929a104": "jadesuncity", "c9e39f440ac256fb": "jadesuncity",
    "8f5070d27ea55df7": "jadesuncomtower", "c3fe9953287175cb": "jadesuncomtower", "a6ebafcee0b21f47": "jadesuncomtower", "3cc7b90fdab06de1": "jadesuncomtower", "de63dfb74afccb75": "jadesuncomtower", "3099ab360f2392c1": "jadesuncomtower",
    "7a62484afa1088f4": "jadesunhq", "414876988b480986": "jadesunhq", "ae97a608dc0881dd": "jadesunhq", "49159f92ca4da1c7": "jadesunhq", "25a252bb8bb917a7": "jadesunhq", "d4076be8a56e1060": "jadesunhq",
    "0c33098f725a86e5": "jadesunlab", "73ea42719808cafa": "jadesunlab", "29d0e27fbb862fca": "jadesunlab", "c1bdc804fbd333b7": "jadesunlab", "563cbcc3acf300eb": "jadesunlab", "a66038de3f396940": "jadesunlab",
    "d0304366155d8583": "jadesunport", "814ece2254287aea": "jadesunport", "f4cb9bf88cf03e5f": "jadesunport", "d195a6a836675d8d": "jadesunport", "76a337c4f627791a": "jadesunport", "f84739541468e8d7": "jadesunport",
    "5a937dab05bb78b1": "missilesilo", "7d67bdeadeacd155": "missilesilo", "1ae087699254edd5": "missilesilo", "c2510ff33d09f27d": "missilesilo",
    "e2ae9213eeaf8c6f": "missilesiloempty", "b10e5644c63b7b55": "missilesiloempty", "e2f00633b24a6ae1": "missilesiloempty", "4b6ceb5f6f1b28a5": "missilesiloempty",
    "99576dd187cabbe2": "mountain", "99ed1ce439386d42": "mountain", "b60c2f53b6627cd6": "mountain", "89e256d9202d169f": "mountain",
    "37b78129192fbc05": "nepipe", "db9b63fe5a9db4e5": "nepipe", "9dbd2129c94219ba": "nepipe", "3a604b510042265d": "nepipe",
    "8109b9fc208a07b5": "neriver", "fa439b5b6ae94781": "neriver", "fc1b484117d223c0": "neriver",
    "43214fc712f6b275": "neroad", "6ffc98f6cc2b33d9": "neroad", "cd4bcb0880bb2bbe": "neroad",
    "05ab86e42314957d": "nesriver", "7bbfba7850576747": "nesriver", "83072aa3094b7726": "nesriver",
    "29f4fed9e69edb4d": "nesroad", "47a85cd9c3220e25": "nesroad", "4952d96121105f17": "nesroad",
    "1ea66d6cee248d54": "neutralairport", "77e721421a92af4f": "neutralairport", "31c9240c96cde89c": "neutralairport", "f025433f4456c667": "neutralairport", "ad3680c0ceb6da30": "neutralairport", "0538ef91e95206de": "neutralairport",
    "99cb3dd7c2d493fc": "neutralbase", "519bd2f675da0306": "neutralbase", "5062ed0d6222f6cd": "neutralbase", "598d07922f09ceba": "neutralbase", "94cb9f36dd28d5fa": "neutralbase", "66565c9ecc8bd499": "neutralbase",
    "066c31c4c0b9bdf8": "neutralcity", "76d655e18badae07": "neutralcity", "5e1de870f9ea1888": "neutralcity", "100f0efbeaa4c012": "neutralcity", "68c63aab341d24f6": "neutralcity", "c12974b230fa1c41": "neutralcity",
    "1146b59588b0033e": "neutralcomtower", "21777e772a39d6f2": "neutralcomtower", "5372c047ec03f4f6": "neutralcomtower", "e2f94ad213c7febb": "neutralcomtower", "14305cc6e3ad8df7": "neutralcomtower", "e4b807902f95884b": "neutralcomtower",
    "d46585f8486e5986": "neutrallab", "95e0a2d830f67cd9": "neutrallab", "2de181542ad74a2d": "neutrallab", "86d4b74e913c260d": "neutrallab", "ef080721eeb1970d": "neutrallab", "84591b9e5c211f6a": "neutrallab",
    "7ab75287fa1d1ba9": "neutralport", "215e00fbca89b778": "neutralport", "2e438f7f65c20261": "neutralport", "d15202dd515f62ab": "neutralport", "74f36a8e8874ed30": "neutralport", "21d9d8159299f4f9": "neutralport",
    "613f19e1d2becdda": "noireclipseairport", "d58b19abb51647d0": "noireclipseairport", "c46df0c7d666e63d": "noireclipseairport", "574b36b1cdfe39b8": "noireclipseairport", "9f889c6b77b58357": "noireclipseairport", "78616bd25d0788b9": "noireclipseairport",
    "21a76fe1d73d90bd": "noireclipsebase", "106168d87fbe5f8b": "noireclipsebase", "3a9ddb379a17fca8": "noireclipsebase", "1d48e0fdcb48ec70": "noireclipsebase", "00d97916848ede34": "noireclipsebase", "3f9e55db98a97d77": "noireclipsebase",
    "d54791fcfafd9e78": "noireclipsecity", "53d90669a7066da7": "noireclipsecity", "8f649c67a0c2b498": "noireclipsecity", "0dff7eae90635afd": "noireclipsecity", "77781d9314282109": "noireclipsecity", "f2506b34ca1fd346": "noireclipsecity",
    "dbf224408637a6b6": "noireclipsecomtower", "28693262d32b7d7a": "noireclipsecomtower", "eb265144cf2200ee": "noireclipsecomtower", "d9dcb21d99723ef6": "noireclipsecomtower", "7180cfe75e593efe": "noireclipsecomtower", "d5f810ba2408bbd2": "noireclipsecomtower",
    "1c4dbdc2dc570702": "noireclipsehq", "328d0e788890ec47": "noireclipsehq", "ef2a2e069e2affff": "noireclipsehq", "281a2439d6f53b57": "noireclipsehq", "6ccfedaaa5a73bc7": "noireclipsehq", "afc66a34ab9b3f3f": "noireclipsehq",
    "f4fa0397e48e179e": "noireclipselab", "9c057c161dcf5be1": "noireclipselab", "8c00b4f526653a25": "noireclipselab", "3cd606403a46d991": "noireclipselab", "a915d5e4da40df29": "noireclipselab", "0cf456f2979fef1a": "noireclipselab",
    "9d332e34b1043b01": "noireclipseport", "cce553af0a46fee0": "noireclipseport", "d3b633bc63171e49": "noireclipseport", "21ac087fedf0ef5c": "noireclipseport", "6059a2bc3b1b5b6b": "noireclipseport", "55db6f4907547ffa": "noireclipseport",
    "03ffa9934053db5a": "npipeend", "67a96aad63411045": "npipeend", "b5d9292784a53c02": "npipeend", "a3dfc6766054461d": "npipeend",
    "4c03f960df157ac2": "orangestarairport", "b6dafecd8077e658": "orangestarairport", "b9a7cdd49ccb4485": "orangestarairport", "e59bb45f0db3a0b7": "orangestarairport", "188c0c807dc1daa0": "orangestarairport", "e090cf73efb1339e": "orangestarairport",
    "6498d65e98b167bd": "orangestarbase", "18268536df61660b": "orangestarbase", "8f6df98bb3c5ca68": "orangestarbase", "05b55bd44243395d": "orangestarbase", "85877013e7359805": "orangestarbase", "4d04c9c690ead4f2": "orangestarbase",
    "24ec7a5110935050": "orangestarcity", "19785ecd1a145fbf": "orangestarcity", "e0a96155dda87af0": "orangestarcity", "b480cdeae28fec7a": "orangestarcity", "8447f48fcf5a10be": "orangestarcity", "855319d5e1814f89": "orangestarcity",
    "5df9343883bca69e": "orangestarcomtower", "58ebbf060698d732": "orangestarcomtower", "c8d755fb139417b6": "orangestarcomtower", "34c3329850406e33": "orangestarcomtower", "431f914b92a5dc4f": "orangestarcomtower", "d0d19f59ec6e0db3": "orangestarcomtower",
    "babba8931c81ad8e": "orangestarhq", "b0603c5fcc7ab7d0": "orangestarhq", "1607dd9ead293457": "orangestarhq", "9a0c99eca0bb4b10": "orangestarhq", "0091177b1bf55828": "orangestarhq", "82c2d775b20f833f": "orangestarhq",
    "1d93f7e1095f3c26": "orangestarlab", "29b6ca1f217c50f9": "orangestarlab", "47d13b1e7c5aadcd": "orangestarlab", "9a0794fa92effe45": "orangestarlab", "96b24cf45452e885": "orangestarlab", "7e5e1567f07be5f2": "orangestarlab",
    "62b6e70b4f6f97c1": "orangestarport", "69554172eff55ba0": "orangestarport", "0dfd0565ff6bd219": "orangestarport", "c9ac949d356dcfb3": "orangestarport", "d043fb32efb3aa08": "orangestarport", "c6d956f6473c4fb1": "orangestarport",
    "0f9d5ee2e21e511a": "pinkcosmosairport", "d4252e6404026320": "pinkcosmosairport", "1e884c836aed0fdd": "pinkcosmosairport", "ca36ef41338c0020": "pinkcosmosairport", "78e61c9d10174027": "pinkcosmosairport", "9ce84c8076771e4d": "pinkcosmosairport",
    "7b0863fefd8efcc5": "pinkcosmosbase", "ce2770678098da23": "pinkcosmosbase", "c031a7242cfbfdb0": "pinkcosmosbase", "9ea47ddf2f1f2c36": "pinkcosmosbase", "4a21e0731f946ff6": "pinkcosmosbase", "a7d4e99627aabd61": "pinkcosmosbase",
    "7da57a78073ee6f0": "pinkcosmoscity", "d5c7c5295550cdaf": "pinkcosmoscity", "906e286472971f50": "pinkcosmoscity", "77b077306421ee1d": "pinkcosmoscity", "5bb5a8cb7444ac39": "pinkcosmoscity", "de45233c48f62c82": "pinkcosmoscity",
    "5600da3ba9c23f56": "pinkcosmoscomtower", "9a409238bd6b381a": "pinkcosmoscomtower", "8f6dc83ad9b33afe": "pinkcosmoscomtower", "692ebd812b70780f": "pinkcosmoscomtower", "542f7ce875f23a87": "pinkcosmoscomtower", "b3675367454fffe3": "pinkcosmoscomtower",
    "fb91323b75665306": "pinkcosmoshq", "510f97023bc3dcc3": "pinkcosmoshq", "28778db64b46ed8a": "pinkcosmoshq", "1f848cdd25a60684": "pinkcosmoshq", "334a25891f67eb7b": "pinkcosmoshq", "7847eefb9516f2b6": "pinkcosmoshq",
    "1850adde7e3ddb56": "pinkcosmoslab", "3a62bc7dd1970de9": "pinkcosmoslab", "91cdb9fbb9d44fdd": "pinkcosmoslab", "c35ba1d269d8915a": "pinkcosmoslab", "7983dcacb835350e": "pinkcosmoslab", "7830249be744a28d": "pinkcosmoslab",
    "208d9eb2c8b7efb1": "pinkcosmosport", "9202d60c51fd68f0": "pinkcosmosport", "3bc4618e697705a9": "pinkcosmosport", "dc064d62263059c4": "pinkcosmosport", "59844e7039a63bb3": "pinkcosmosport", "6a21d95074969346": "pinkcosmosport",
    "b869d625041db42a": "plain", "2730edebf0b95571": "plain", "aa64eb0308525c45": "plain", "d98a3d5f0ec257a5": "plain",
    "d9434bf8fce947e2": "purplelightningairport", "f70bd10f2b6c68f8": "purplelightningairport", "c1aab82ca07fddd5": "purplelightningairport", "8035ea4ec14b6dcd": "purplelightningairport", "9549d960d1063356": "purplelightningairport", "b6d31d55c579da08": "purplelightningairport",
    "d88b0dffd2afb885": "purplelightningbase", "ae8bfc7cc9f32893": "purplelightningbase", "2d35953d43d06010": "purplelightningbase", "f22f3df224e7883f": "purplelightningbase", "85bfa0d19de064eb": "purplelightningbase", "33dd4f0c1a09ef80": "purplelightningbase",
    "634d84d885448040": "purplelightningcity", "fa72f3ba1be6cdef": "purplelightningcity", "8b1927dc50a323f0": "purplelightningcity", "a4d16fe822e6dc68": "purplelightningcity", "138f3ac2f6ae371c": "purplelightningcity", "b0a10198d6508297": "purplelightningcity",
    "f9ebbc34970fbf9e": "purplelightningcomtower", "3f7f34f9bf926532": "purplelightningcomtower", "3929ae7ea23bd276": "purplelightningcomtower", "9d6316708ffd8c94": "purplelightningcomtower", "a1a3f6d9ff86076c": "purplelightningcomtower", "c2a8fe4a5d26bc80": "purplelightningcomtower",
    "64e5d6ae1ee2d286": "purplelightninghq", "91c9a2b1f5af5bb4": "purplelightninghq", "aba0680c22b435c7": "purplelightninghq", "0d6d6ec42bcdd4e4": "purplelightninghq", "291a9a7fd4f5369c": "purplelightninghq", "5668e00cef9dab27": "purplelightninghq",
    "f542d2314c0097ee": "purplelightninglab", "37a4012a2a9dd6f1": "purplelightninglab", "f12950c749ac53c5": "purplelightninglab", "fae92b9b572bdcef": "purplelightninglab", "8082b9ab9c5b2fa7": "purplelightninglab", "41b2a933aa4b6950": "purplelightninglab",
    "c309ee200aee9ed1": "purplelightningport", "f2270925ee67ef50": "purplelightningport", "adda3dbe97609679": "purplelightningport", "585a6b524a8985a9": "purplelightningport", "d4792c128c49762a": "purplelightningport", "1dae1164cb621eb3": "purplelightningport",
    "502775349adc37c2": "redfireairport", "23ee5b041af3d238": "redfireairport", "6e10c3420b764d65": "redfireairport", "b241ddfd1fbf0073": "redfireairport", "d45137a29883535c": "redfireairport", "a7b7f05df9cc4b3a": "redfireairport",
    "e3d5f80f3c76bb8d": "redfirebase", "ccbe950a62e08c0b": "redfirebase", "ce465a49ee546468": "redfirebase", "6ffff6d46b4db065": "redfirebase", "bd9246bc06299161": "redfirebase", "ba927830d1e72766": "redfirebase",
    "5fa549bc24007fd0": "redfirecity", "ec98d5c93b9a6f5f": "redfirecity", "aaf57002ab10a500": "redfirecity", "5ffd4060e6f24d8a": "redfirecity", "7849cb0138fb765a": "redfirecity", "270c8476700b41cd": "redfirecity",
    "cc9013c9f68002de": "redfirecomtower", "e46c1126505087b2": "redfirecomtower", "771b01b4b69545b6": "redfirecomtower", "2ef342f87d22ad4a": "redfirecomtower", "444ee98e7ffe01f6": "redfirecomtower", "10e58353cae86b6e": "redfirecomtower",
    "e6132c3843e89ba9": "redfirehq", "7e88d4680c66d509": "redfirehq", "fff978a35c878259": "redfirehq", "035bc4e987b29c4b": "redfirehq", "b3e4c8765d3bed53": "redfirehq", "a1b11d256ade3f7f": "redfirehq",
    "ea376cc82aefa5a6": "redfirelab", "0a000fbc8b5b7379": "redfirelab", "1e6a8fe0ce6371dd": "redfirelab", "80cfc07dc89388d1": "redfirelab", "45dbe9aa9f9c74b5": "redfirelab", "c43a5f5128cd6f3e": "redfirelab",
    "848e5f08d9825149": "redfireport", "175d32d423e93678": "redfireport", "96cc5d66de9b91c1": "redfireport", "352917b06ee7ca9f": "redfireport", "4b8e5e9dc3e5eadc": "redfireport", "d0c0871647ad41dd": "redfireport",
    "77f77125af4c361d": "reef", "1de922d4b39af5ce": "reef", "c9d1bee4037d7eea": "reef",
    "99489b364a8fde3d": "sea", "775f94619c94f075": "sea", "97e591bc2afdbac5": "sea",
    "5dfe86dff5161272": "silverclawairport", "d67759a3b9af16b8": "silverclawairport", "5b1b3f714b682bc5": "silverclawairport", "1e0abf0df5781de2": "silverclawairport", "6a7431ed258f55e9": "silverclawairport", "bb184e15c2eea1d3": "silverclawairport",
    "e3a2f31fbbc09b0d": "silverclawbase", "5e2921a15121c55b": "silverclawbase", "b7181c2bda2cb318": "silverclawbase", "943d4e7fbeeb720f": "silverclawbase", "4adc7e7ab9440fb7": "silverclawbase", "fd5f3ec7bea20b44": "silverclawbase",
    "156dc86b0b31e740": "silverclawcity", "5268c0cb267f1d9f": "silverclawcity", "607154200b32b170": "silverclawcity", "110fe3c4e7f2d82f": "silverclawcity", "2962287b3620d10b": "silverclawcity", "6698ee74944caa60": "silverclawcity",
    "f92ea898586c3b4e": "silverclawcomtower", "d6e60d3b31940362": "silverclawcomtower", "7e603c636cdf6b36": "silverclawcomtower", "b02e9dfb4a5252ed": "silverclawcomtower", "fd8754b4b989dfa9": "silverclawcomtower", "e69d689d96ccdb7d": "silverclawcomtower",
    "e3cc428531d4d20d": "silverclawhq", "b06a81b1f90255de": "silverclawhq", "c0ef87cc311528f9": "silverclawhq", "d78762e332f7d4ee": "silverclawhq", "a6a763cc464b861e": "silverclawhq", "8313f4ad102c906a": "silverclawhq",
    "e726dfcaeab87c66": "silverclawlab", "83db49566aeeb499": "silverclawlab", "2d4d689d3c07abed": "silverclawlab", "56e70cbdfdc04a0a": "silverclawlab", "8c58cce3fd03b922": "silverclawlab", "f3df478a904da40d": "silverclawlab",
    "0cf2d2539718bae9": "silverclawport", "8de402ed0c481818": "silverclawport", "008c34b705239041": "silverclawport", "43dba301e513900e": "silverclawport", "f684dac2d973321d": "silverclawport", "bd5576b4d48d9ce4": "silverclawport",
    "a41cfd5cfb316ac6": "spipeend", "17fa46a0f36fb171": "spipeend", "02f0a636a94cdd25": "spipeend", "c0768b4a0c0be12d": "spipeend",
    "805ac205a2d01d65": "swnriver", "e37654be29367964": "swnriver", "05544d0d00bed407": "swnriver",
    "b7bb9c077a724355": "swnroad", "f408a734bb2d4203": "swnroad", "b8e4e45be3b18849": "swnroad",
    "b76e27907ee89d5f": "swpipe", "5360270cb16961ee": "swpipe", "47e757cbaf508dc4": "swpipe", "fb85b6a2986b57c5": "swpipe",
    "5df71c1c93390c6d": "swriver", "ac9a927d970ce81e": "swriver", "adfa3eaac77b78ee": "swriver",
    "f5838b02f2581e7d": "swroad", "5893ed5ce9949ae8": "swroad", "7ad97606833e7eab": "swroad",
    "b0fb03a85190ce72": "tealgalaxyairport", "f13eee8ff3279b38": "tealgalaxyairport", "b514ac81e60dfc75": "tealgalaxyairport", "e62037fb1e4d6bf7": "tealgalaxyairport", "f7e4b2f5b607305c": "tealgalaxyairport", "9fc86399a3f8a52a": "tealgalaxyairport",
    "4d24e707c2b5b775": "tealgalaxybase", "619e86792c1f9263": "tealgalaxybase", "4c5739683c7ed180": "tealgalaxybase", "a3246453e765a141": "tealgalaxybase", "975db10fcca518ed": "tealgalaxybase", "bee258b72fbd3036": "tealgalaxybase",
    "b089497e67aefb58": "tealgalaxycity", "6d7c14d8474b1c87": "tealgalaxycity", "f9ae641a53bca328": "tealgalaxycity", "69b217bc8a994146": "tealgalaxycity", "fafd01edaa7dbf8e": "tealgalaxycity", "d83e51319852a229": "tealgalaxycity",
    "cdd6ac81844149be": "tealgalaxycomtower", "e86cd094be1dc312": "tealgalaxycomtower", "1dfb6c0181bc6b56": "tealgalaxycomtower", "21959883064b62a0": "tealgalaxycomtower", "373d7e65eb6558e0": "tealgalaxycomtower", "782fcc60729b16b0": "tealgalaxycomtower",
    "e11b913ebb7e85e5": "tealgalaxyhq", "e87d4e805fbf12a7": "tealgalaxyhq",
    "dedb6b22b1c9bc8e": "tealgalaxylab", "c60ecdb209e349b1": "tealgalaxylab", "55a0a255004ce485": "tealgalaxylab", "253173282df07a51": "tealgalaxylab", "c32fb4557d82ef0d": "tealgalaxylab", "8f0eff87edb57e86": "tealgalaxylab",
    "b85c4a9a655e58f1": "tealgalaxyport", "f27494ea41f26570": "tealgalaxyport", "ac5015077c797bb9": "tealgalaxyport", "3f2e6307c54c44d3": "tealgalaxyport", "1890da1fe6d86ab0": "tealgalaxyport", "60d5fc17b51371a5": "tealgalaxyport",
    "3c62aac9ca4e5b7a": "umberwildsairport", "b487269d090e57a0": "umberwildsairport", "f887e8a056b9668d": "umberwildsairport", "97044e8e7883f0d8": "umberwildsairport", "b4167d5d580e52ff": "umberwildsairport", "191f8cb05b5e4e5d": "umberwildsairport",
    "35f677e0ace16afd": "umberwildsbase", "a76e6d912dd1e65b": "umberwildsbase", "1465906ca9c3b588": "umberwildsbase", "3a0740bd9931a250": "umberwildsbase", "becb3b24bb1c60d4": "umberwildsbase", "8d678f183c9df947": "umberwildsbase",
    "9bed8b62f9e20608": "umberwildscity", "9421579e03b9cf57": "umberwildscity", "c1e32d86f631c318": "umberwildscity", "de24a37f59c29843": "umberwildscity", "f68e69fbc9422b28": "umberwildscity", "eff7e39b7db59172": "umberwildscity",
    "beebfca2f5306ba3": "umberwildscomtower", "8f9f2de2b1d3750f": "umberwildscomtower", "eac41303713f3597": "umberwildscomtower", "6b25ea716ea7eb12": "umberwildscomtower", "c5e9c0488760d801": "umberwildscomtower", "3c30ae7466f5f584": "umberwildscomtower",
    "4f7281aa22559bb6": "umberwildshq", "ebf79ef929274008": "umberwildshq", "28eda0a18ebae8c7": "umberwildshq", "b91d5ea0276d38de": "umberwildshq", "62bc40d8c6c9ad36": "umberwildshq", "4ab5e7724fed0856": "umberwildshq",
    "b1b3dfb6ef5e222b": "umberwildslab", "b74c5cfdbe94ede5": "umberwildslab", "cab0c2060779d12e": "umberwildslab", "548d44953bb47c26": "umberwildslab", "03f47565a2975e7e": "umberwildslab", "bb7cbf929e471fb1": "umberwildslab",
    "f7f9dd2e8b23fe31": "umberwildsport", "545bcbcfc1142980": "umberwildsport", "d5853f24ab6e7ed9": "umberwildsport", "9eef98f958190c31": "umberwildsport", "8fa61c6d26a831da": "umberwildsport", "131142f0b555fad7": "umberwildsport",
    "bc10e783207abe75": "vbridge", "5b8803b6ff9e4215": "vbridge", "e03f44a0962a0ab1": "vbridge",
    "0870a31379cb8a0d": "vpipe", "8175bed9a60c07ed": "vpipe", "80dee4d586379905": "vpipe", "9e599c63f5f5058d": "vpipe",
    "ed6833071d15edad": "vpiperubble", "a27afc6ece78af71": "vpiperubble", "a1f6bf45c7d6c331": "vpiperubble", "fe1946a7ca609875": "vpiperubble",
    "a33ccf5f09671a35": "vpipeseam", "9a58674545687771": "vpipeseam", "f84ba67e37118e62": "vpipeseam", "c15faf671f7d9fe5": "vpipeseam",
    "da692ab198866cdd": "vriver", "db2b7c21f83fea19": "vriver", "fb397d482d139a1d": "vriver",
    "4fb117b2538d2395": "vroad", "719d70f9e6a3d911": "vroad", "52869a19b809b0eb": "vroad",
    "0ba2f20e066a4f75": "vshoal", "a30e7886f1833635": "vshoal", "6e702c4e06004f4f": "vshoal",
    "10dbeb155dddc0b5": "vshoale", "1d00fe78d187319b": "vshoale", "995cf613a36301e4": "vshoale",
    "a6cadb45a0d8dbc2": "whitenovaairport", "8824592d6c496cd8": "whitenovaairport", "900b0a73d989ff45": "whitenovaairport", "8dd351d1cc057814": "whitenovaairport", "d2502ea6a8c95dc7": "whitenovaairport", "ae2f8d288f4f39e5": "whitenovaairport",
    "dda95f4aa4c7fd0c": "whitenovabase", "2efcb7a74acb57d6": "whitenovabase", "37770f3394df6d3d": "whitenovabase", "d470a5208afd62c4": "whitenovabase", "513ca6eeb1de1f44": "whitenovabase", "8fa17c47a1ff201f": "whitenovabase",
    "61d64b2b21571d48": "whitenovacity", "13bdd8a769d7cce7": "whitenovacity", "c97c00c96f9f6c28": "whitenovacity", "5fc2141dc001d8ee": "whitenovacity", "f7da931cdf66e34a": "whitenovacity", "5f229865a310a449": "whitenovacity",
    "a3610dbaf5ac0796": "whitenovacomtower", "f6b897a0a374a23a": "whitenovacomtower", "6c15dda92c21086e": "whitenovacomtower", "fbe6a022ce664cf9": "whitenovacomtower", "6c5a8c3b04d1ac95": "whitenovacomtower", "fb2d00d04f548569": "whitenovacomtower",
    "244d7ff501b2b4ec": "whitenovahq", "ffff408ac0eb4f59": "whitenovahq", "f07e6ca58daa7e96": "whitenovahq", "b96f858c0d7dc33b": "whitenovahq", "29e98f71684712b7": "whitenovahq", "13152927d849fce0": "whitenovahq",
    "ca5cfbfbd917614e": "whitenovalab", "b506648c723568b1": "whitenovalab", "bf85dbd257c05465": "whitenovalab", "bb1e5920a5200495": "whitenovalab", "281f4e47f81a9615": "whitenovalab", "f8c4029d7b19ad82": "whitenovalab",
    "19164d41e5290249": "whitenovaport", "764b4bda7082cd68": "whitenovaport", "2e468ccb1fa9ba21": "whitenovaport", "e67bee7a34d6b133": "whitenovaport", "7a0b4e9ad15eddb8": "whitenovaport", "09b8a7c28e9f7345": "whitenovaport",
    "7c91351cc556a9d5": "wneriver", "4d587f8250357381": "wneriver", "03eed32e08a34f54": "wneriver",
    "5cf02c01ec99c29d": "wneroad", "08f4e06b4bfc4573": "wneroad", "e7018ea675144615": "wneroad",
    "29989112d8b2d576": "wnpipe", "d416862bb24ee441": "wnpipe", "277f55c7a6e715c2": "wnpipe", "15d35a3711ee363d": "wnpipe",
    "9accb1c1a22be895": "wnriver", "87657500136c41d9": "wnriver", "6cfd5307f6bd1ad6": "wnriver",
    "ecdf75009154c655": "wnroad", "b27265bfb687adba": "wnroad", "195113405bfe94e7": "wnroad",
    "b3c5246dffd6bf30": "wood", "5b2b94bdbbc306c1": "wood", "b2e8f5e1664eadca": "wood", "582de55ec2e0f375": "wood",
    "e76396567e1762f2": "wpipeend", "fe2177c1a8e250e2": "wpipeend", "eb068bce6f3a234c": "wpipeend", "bb565ce2dd043075": "wpipeend",
    "ed358b27ac86ea22": "yellowcometairport", "2e938339af21d9d8": "yellowcometairport", "37ca8e0b59c3ac65": "yellowcometairport", "0c91870f6dea089f": "yellowcometairport", "62507b1f3db41c18": "yellowcometairport", "4ebebe4b00240f86": "yellowcometairport",
    "e02b41e2fa7d0e9d": "yellowcometbase", "8388f6a2501a47db": "yellowcometbase", "b60fbe03246189b8": "yellowcometbase", "0dc67d693e57502c": "yellowcometbase", "bf6ab90237b3549c": "yellowcometbase", "c31c5004189e34cb": "yellowcometbase",
    "a7be4e021bec99f8": "yellowcometcity", "d88b234667854487": "yellowcometcity", "d9cb164f7b590688": "yellowcometcity", "e1b33157dfb97672": "yellowcometcity", "2b513cd908eb21c6": "yellowcometcity", "8012b5979b810c51": "yellowcometcity",
    "56fb19af2e3cb796": "yellowcometcomtower", "13421f29f557a07a": "yellowcometcomtower", "bb69a63ec118089e": "yellowcometcomtower", "2320fc188df4a3bb": "yellowcometcomtower", "418c67a1ce3f1c07": "yellowcometcomtower", "f3310fb2a8a4899b": "yellowcometcomtower",
    "222dd0c20754d5d4": "yellowcomethq", "8e5bd74929cf930d": "yellowcomethq", "705ccb0ba49e9fed": "yellowcomethq", "84e96da7478be30d": "yellowcomethq", "f9e6d8de569fe32d": "yellowcomethq", "919162aa17d133ed": "yellowcomethq",
    "220080644f1596ae": "yellowcometlab", "a6ba5051ebe8fa01": "yellowcometlab", "a9272de2dc24bc15": "yellowcometlab", "c1dd6311e426936d": "yellowcometlab", "0407714e64ea6fbd": "yellowcometlab", "f0ac663ce81f2daa": "yellowcometlab",
    "508472c33d67d111": "yellowcometport", "cff0f69acfad8680": "yellowcometport", "70747452f5200429": "yellowcometport", "07e10cdf7b66930b": "yellowcometport", "a586712590d46aa0": "yellowcometport", "2195b8c3b8e10d09": "yellowcometport"
};
const COUNTRY_LIST = {
    "os": {"code": "os", "name": "orangestar"},
    "bm": {"code": "bm", "name": "bluemoon"},
    "ge": {"code": "ge", "name": "greenearth"},
    "yc": {"code": "yc", "name": "yellowcomet"},
    "bh": {"code": "bh", "name": "blackhole"},
    "rf": {"code": "rf", "name": "redfire"},
    "gs": {"code": "gs", "name": "greysky"},
    "bd": {"code": "bd", "name": "browndesert"},
    "ab": {"code": "ab", "name": "amberblossom"},
    "js": {"code": "js", "name": "jadesun"},
    "ci": {"code": "ci", "name": "cobaltice"},
    "pc": {"code": "pc", "name": "pinkcosmos"},
    "tg": {"code": "tg", "name": "tealgalaxy"},
    "pl": {"code": "pl", "name": "purplelightning"},
    "ar": {"code": "ar", "name": "acidraid"},
    "wn": {"code": "wn", "name": "whitenova"},
    "aa": {"code": "aa", "name": "azureastroid"},
    "ne": {"code": "ne", "name": "noireclipse"},
    "sc": {"code": "sc", "name": "silverclaw"},
    "uw": {"code": "uw", "name": "umberwilds"}
};
const LUCK_DATA = {
    "Normal": [
        {"a": 0.0, "b": -10.0, "c": 100.0, "lower": 0, "upper": 9}
    ],
    "Sonja": [
        {"a": -0.5, "b": -9.5, "c": 55.0, "lower": -9, "upper": 0},
        {"a": 0.5, "b": -10.5, "c": 55.0, "lower": 0, "upper": 9}
    ],
    "DS Sonja": [
        {"a": -1.0, "b": -9.0, "c": 80.0, "lower": -4, "upper": 0},
        {"a": 0.0, "b": -10.0, "c": 80.0, "lower": 0, "upper": 5},
        {"a": 1.0, "b": -21.0, "c": 110.0, "lower": 5, "upper": 9}
    ],
    "Rachel_COP": [
        {"a": 0.0, "b": -2.5, "c": 100.0, "lower": 0, "upper": 39}
    ],
    "Nell_D2D": [
        {"a": 0.0, "b": -5.0, "c": 100.0, "lower": 0, "upper": 19}
    ],
    "Nell_COP": [
        {"a": 0.0, "b": -1.66666667, "c": 100.0, "lower": 0, "upper": 59}
    ],
    "Nell_SCOP": [
        {"a": 0.0, "b": -1.0, "c": 100.0, "lower": 0, "upper": 99}
    ],
    "Flak_D2D": [
        {"a": -0.2, "b": -3.8, "c": 82.0, "lower": -9, "upper": 0},
        {"a": 0.0, "b": -4.0, "c": 82.0, "lower": 0, "upper": 15},
        {"a": 0.2, "b": -10.2, "c": 130.0, "lower": 15, "upper": 24}
    ],
    "Flak_COP": [
        {"a": -0.05, "b": -1.95, "c": 81.0, "lower": -19, "upper": 0},
        {"a": 0.0, "b": -2.0, "c": 81.0, "lower": 0, "upper": 30},
        {"a": 0.05, "b": -5.05, "c": 127.5, "lower": 30, "upper": 49}
    ],
    "Flak_SCOP": [
        {"a": -0.01388889, "b": -1.09722222, "c": 78.33333333, "lower": -39, "upper": 0},
        {"a": 0.0, "b": -1.11111111, "c": 78.33333333, "lower": 0, "upper": 50},
        {"a": 0.01388889, "b": -2.51388889, "c": 113.75, "lower": 50, "upper": 89}
    ],
    "Jugger_D2D": [
        {"a": -0.11111111, "b": -3.22222222, "c": 76.66666667, "lower": -14, "upper": 0},
        {"a": 0.0, "b": -3.33333333, "c": 76.66666667, "lower": 0, "upper": 15},
        {"a": 0.11111111, "b": -6.77777778, "c": 103.33333333, "lower": 15, "upper": 29}
    ],
    "Jugger_COP": [
        {"a": -0.03636364, "b": -1.78181818, "c": 78.18181818, "lower": -24, "upper": 0},
        {"a": 0.0, "b": -1.81818182, "c": 78.18181818, "lower": 0, "upper": 30},
        {"a": 0.03636364, "b": -4.03636364, "c": 112.0, "lower": 30, "upper": 54}
    ],
    "Jugger_SCOP": [
        {"a": -0.01169591, "b": -1.04093567, "c": 76.84210526, "lower": -44, "upper": 0},
        {"a": 0.0, "b": -1.05263158, "c": 76.84210526, "lower": 0, "upper": 50},
        {"a": 0.01169591, "b": -2.23391813, "c": 106.66666667, "lower": 50, "upper": 94}
    ]
};
const CO_DATA = {
    "andy": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            }
        }
    },
    "hachi": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 0.9},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 0.5},
            "SCOP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 0.5}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            }
        }
    },
    "jake": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 0.1},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 0.2},
            "SCOP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 0.4}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            }
        }
    },
    "max": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.4, "defense": 0.1},
                "SCOP": {"attack": 0.6, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.4, "defense": 0.1},
                "SCOP": {"attack": 0.6, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.4, "defense": 0.1},
                "SCOP": {"attack": 0.6, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.4, "defense": 0.1},
                "SCOP": {"attack": 0.6, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.4, "defense": 0.1},
                "SCOP": {"attack": 0.6, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.4, "defense": 0.1},
                "SCOP": {"attack": 0.6, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.4, "defense": 0.1},
                "SCOP": {"attack": 0.6, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.4, "defense": 0.1},
                "SCOP": {"attack": 0.6, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.4, "defense": 0.1},
                "SCOP": {"attack": 0.6, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.4, "defense": 0.1},
                "SCOP": {"attack": 0.6, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.4, "defense": 0.1},
                "SCOP": {"attack": 0.6, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.4, "defense": 0.1},
                "SCOP": {"attack": 0.6, "defense": 0.1}
            }
        }
    },
    "nell": {
        "Global": {
            "D2D": {"good_luck": 19, "bad_luck": 0, "unit_cost": 1},
            "COP": {"good_luck": 59, "bad_luck": 0, "unit_cost": 1},
            "SCOP": {"good_luck": 99, "bad_luck": 0, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            }
        }
    },
    "rachel": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"good_luck": 39, "bad_luck": 0, "unit_cost": 1},
            "SCOP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1}
        },
        "Missile": {
            "SCOP": {"footsoldier": 3, "unit_value": 3, "unit_hp": 3}
        },
        "Units": {
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            }
        }
    },
    "sami": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0.3, "defense": 0},
                "COP": {"attack": 0.6, "defense": 0.1},
                "SCOP": {"attack": 0.8, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0.3, "defense": 0},
                "COP": {"attack": 0.6, "defense": 0.1},
                "SCOP": {"attack": 0.8, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            }
        }
    },
    "colin": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 0.8},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 0.8},
            "SCOP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 0.8}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            }
        }
    },
    "grit": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": -0.2, "defense": 0},
                "COP": {"attack": -0.1, "defense": 0.1},
                "SCOP": {"attack": -0.1, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": -0.2, "defense": 0},
                "COP": {"attack": -0.1, "defense": 0.1},
                "SCOP": {"attack": -0.1, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": -0.2, "defense": 0},
                "COP": {"attack": -0.1, "defense": 0.1},
                "SCOP": {"attack": -0.1, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.5, "defense": 0.1},
                "SCOP": {"attack": 0.5, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.5, "defense": 0.1},
                "SCOP": {"attack": 0.5, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": -0.2, "defense": 0},
                "COP": {"attack": -0.1, "defense": 0.1},
                "SCOP": {"attack": -0.1, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.5, "defense": 0.1},
                "SCOP": {"attack": 0.5, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": -0.2, "defense": 0},
                "COP": {"attack": -0.1, "defense": 0.1},
                "SCOP": {"attack": -0.1, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": -0.2, "defense": 0},
                "COP": {"attack": -0.1, "defense": 0.1},
                "SCOP": {"attack": -0.1, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": -0.2, "defense": 0},
                "COP": {"attack": -0.1, "defense": 0.1},
                "SCOP": {"attack": -0.1, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.5, "defense": 0.1},
                "SCOP": {"attack": 0.5, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": -0.2, "defense": 0},
                "COP": {"attack": -0.1, "defense": 0.1},
                "SCOP": {"attack": -0.1, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": -0.2, "defense": 0},
                "COP": {"attack": -0.1, "defense": 0.1},
                "SCOP": {"attack": -0.1, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.5, "defense": 0.1},
                "SCOP": {"attack": 0.5, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": -0.2, "defense": 0},
                "COP": {"attack": -0.1, "defense": 0.1},
                "SCOP": {"attack": -0.1, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": -0.2, "defense": 0},
                "COP": {"attack": -0.1, "defense": 0.1},
                "SCOP": {"attack": -0.1, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.5, "defense": 0.1},
                "SCOP": {"attack": 0.5, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": -0.2, "defense": 0},
                "COP": {"attack": -0.1, "defense": 0.1},
                "SCOP": {"attack": -0.1, "defense": 0.1}
            }
        }
    },
    "olaf": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            }
        }
    },
    "sasha": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            }
        }
    },
    "drake": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": -0.3, "defense": 0},
                "COP": {"attack": -0.2, "defense": 0.1},
                "SCOP": {"attack": -0.2, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": -0.3, "defense": 0},
                "COP": {"attack": -0.2, "defense": 0.1},
                "SCOP": {"attack": -0.2, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": -0.3, "defense": 0},
                "COP": {"attack": -0.2, "defense": 0.1},
                "SCOP": {"attack": -0.2, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": 0, "defense": 0.1},
                "COP": {"attack": 0.1, "defense": 0.2},
                "SCOP": {"attack": 0.1, "defense": 0.2}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0, "defense": 0.1},
                "COP": {"attack": 0.1, "defense": 0.2},
                "SCOP": {"attack": 0.1, "defense": 0.2}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0.1},
                "COP": {"attack": 0, "defense": 0.2},
                "SCOP": {"attack": 0, "defense": 0.2}
            },
            "18": { //Sub
                "D2D": {"attack": 0, "defense": 0.1},
                "COP": {"attack": 0.1, "defense": 0.2},
                "SCOP": {"attack": 0.1, "defense": 0.2}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0.1},
                "COP": {"attack": 0, "defense": 0.2},
                "SCOP": {"attack": 0, "defense": 0.2}
            },
            "29": { //Carrier
                "D2D": {"attack": 0, "defense": 0.1},
                "COP": {"attack": 0.1, "defense": 0.2},
                "SCOP": {"attack": 0.1, "defense": 0.2}
            },
            "30": { //Stealth
                "D2D": {"attack": -0.3, "defense": 0},
                "COP": {"attack": -0.2, "defense": 0.1},
                "SCOP": {"attack": -0.2, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            }
        }
    },
    "eagle": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": 0.15, "defense": 0.1},
                "COP": {"attack": 0.3, "defense": 0.3},
                "SCOP": {"attack": 0.3, "defense": 0.3}
            },
            "12": { //Bomber
                "D2D": {"attack": 0.15, "defense": 0.1},
                "COP": {"attack": 0.3, "defense": 0.3},
                "SCOP": {"attack": 0.3, "defense": 0.3}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0.15, "defense": 0.1},
                "COP": {"attack": 0.3, "defense": 0.3},
                "SCOP": {"attack": 0.3, "defense": 0.3}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0.1},
                "COP": {"attack": 0, "defense": 0.3},
                "SCOP": {"attack": 0, "defense": 0.3}
            },
            "15": { //Battleship
                "D2D": {"attack": -0.3, "defense": 0},
                "COP": {"attack": -0.2, "defense": 0.1},
                "SCOP": {"attack": -0.2, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": -0.3, "defense": 0},
                "COP": {"attack": -0.2, "defense": 0.1},
                "SCOP": {"attack": -0.2, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": -0.3, "defense": 0},
                "COP": {"attack": -0.2, "defense": 0.1},
                "SCOP": {"attack": -0.2, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": -0.3, "defense": 0},
                "COP": {"attack": -0.2, "defense": 0.1},
                "SCOP": {"attack": -0.2, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": 0.15, "defense": 0.1},
                "COP": {"attack": 0.3, "defense": 0.3},
                "SCOP": {"attack": 0.3, "defense": 0.3}
            },
            "46": { //Neotank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0.1},
                "COP": {"attack": 0, "defense": 0.3},
                "SCOP": {"attack": 0, "defense": 0.3}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            }
        }
    },
    "javier": {
        "Global": {
            "D2D": {"indirect_defense": 0.2, "tower_multiplier": 1, "good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"indirect_defense": 0.4, "tower_multiplier": 2, "good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": {"indirect_defense": 0.8, "tower_multiplier": 3, "good_luck": 9, "bad_luck": 0, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            }
        }
    },
    "jess": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.3, "defense": 0.1},
                "SCOP": {"attack": 0.5, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.3, "defense": 0.1},
                "SCOP": {"attack": 0.5, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.3, "defense": 0.1},
                "SCOP": {"attack": 0.5, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.3, "defense": 0.1},
                "SCOP": {"attack": 0.5, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.3, "defense": 0.1},
                "SCOP": {"attack": 0.5, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.3, "defense": 0.1},
                "SCOP": {"attack": 0.5, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.3, "defense": 0.1},
                "SCOP": {"attack": 0.5, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.3, "defense": 0.1},
                "SCOP": {"attack": 0.5, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.3, "defense": 0.1},
                "SCOP": {"attack": 0.5, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.3, "defense": 0.1},
                "SCOP": {"attack": 0.5, "defense": 0.1}
            }
        }
    },
    "grimm": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0.3, "defense": -0.2},
                "COP": {"attack": 0.6, "defense": -0.1},
                "SCOP": {"attack": 0.9, "defense": -0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0.3, "defense": -0.2},
                "COP": {"attack": 0.6, "defense": -0.1},
                "SCOP": {"attack": 0.9, "defense": -0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0.3, "defense": -0.2},
                "COP": {"attack": 0.6, "defense": -0.1},
                "SCOP": {"attack": 0.9, "defense": -0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0.3, "defense": -0.2},
                "COP": {"attack": 0.6, "defense": -0.1},
                "SCOP": {"attack": 0.9, "defense": -0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0.3, "defense": -0.2},
                "COP": {"attack": 0.6, "defense": -0.1},
                "SCOP": {"attack": 0.9, "defense": -0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": -0.2},
                "COP": {"attack": 0, "defense": -0.1},
                "SCOP": {"attack": 0, "defense": -0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0.3, "defense": -0.2},
                "COP": {"attack": 0.6, "defense": -0.1},
                "SCOP": {"attack": 0.9, "defense": -0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0.3, "defense": -0.2},
                "COP": {"attack": 0.6, "defense": -0.1},
                "SCOP": {"attack": 0.9, "defense": -0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0.3, "defense": -0.2},
                "COP": {"attack": 0.6, "defense": -0.1},
                "SCOP": {"attack": 0.9, "defense": -0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0.3, "defense": -0.2},
                "COP": {"attack": 0.6, "defense": -0.1},
                "SCOP": {"attack": 0.9, "defense": -0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": 0.3, "defense": -0.2},
                "COP": {"attack": 0.6, "defense": -0.1},
                "SCOP": {"attack": 0.9, "defense": -0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": 0.3, "defense": -0.2},
                "COP": {"attack": 0.6, "defense": -0.1},
                "SCOP": {"attack": 0.9, "defense": -0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0.3, "defense": -0.2},
                "COP": {"attack": 0.6, "defense": -0.1},
                "SCOP": {"attack": 0.9, "defense": -0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": -0.2},
                "COP": {"attack": 0, "defense": -0.1},
                "SCOP": {"attack": 0, "defense": -0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": 0.3, "defense": -0.2},
                "COP": {"attack": 0.6, "defense": -0.1},
                "SCOP": {"attack": 0.9, "defense": -0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0.3, "defense": -0.2},
                "COP": {"attack": 0.6, "defense": -0.1},
                "SCOP": {"attack": 0.9, "defense": -0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": -0.2},
                "COP": {"attack": 0, "defense": -0.1},
                "SCOP": {"attack": 0, "defense": -0.1}
            },
            "18": { //Sub
                "D2D": {"attack": 0.3, "defense": -0.2},
                "COP": {"attack": 0.6, "defense": -0.1},
                "SCOP": {"attack": 0.9, "defense": -0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": -0.2},
                "COP": {"attack": 0, "defense": -0.1},
                "SCOP": {"attack": 0, "defense": -0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": 0.3, "defense": -0.2},
                "COP": {"attack": 0.6, "defense": -0.1},
                "SCOP": {"attack": 0.9, "defense": -0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": 0.3, "defense": -0.2},
                "COP": {"attack": 0.6, "defense": -0.1},
                "SCOP": {"attack": 0.9, "defense": -0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0.3, "defense": -0.2},
                "COP": {"attack": 0.6, "defense": -0.1},
                "SCOP": {"attack": 0.9, "defense": -0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0.3, "defense": -0.2},
                "COP": {"attack": 0.6, "defense": -0.1},
                "SCOP": {"attack": 0.9, "defense": -0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": -0.2},
                "COP": {"attack": 0, "defense": -0.1},
                "SCOP": {"attack": 0, "defense": -0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0.3, "defense": -0.2},
                "COP": {"attack": 0.6, "defense": -0.1},
                "SCOP": {"attack": 0.9, "defense": -0.1}
            }
        }
    },
    "kanbei": {
        "Global": {
            "D2D": {"counter_bonus": 0, "good_luck": 9, "bad_luck": 0, "unit_cost": 1.2},
            "COP": {"counter_bonus": 0, "good_luck": 9, "bad_luck": 0, "unit_cost": 1.2},
            "SCOP": {"counter_bonus": 0.5, "good_luck": 9, "bad_luck": 0, "unit_cost": 1.2}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0.3, "defense": 0.3},
                "COP": {"attack": 0.5, "defense": 0.4},
                "SCOP": {"attack": 0.5, "defense": 0.6}
            },
            "2": { //Mech
                "D2D": {"attack": 0.3, "defense": 0.3},
                "COP": {"attack": 0.5, "defense": 0.4},
                "SCOP": {"attack": 0.5, "defense": 0.6}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0.3, "defense": 0.3},
                "COP": {"attack": 0.5, "defense": 0.4},
                "SCOP": {"attack": 0.5, "defense": 0.6}
            },
            "4": { //Tank
                "D2D": {"attack": 0.3, "defense": 0.3},
                "COP": {"attack": 0.5, "defense": 0.4},
                "SCOP": {"attack": 0.5, "defense": 0.6}
            },
            "5": { //Recon
                "D2D": {"attack": 0.3, "defense": 0.3},
                "COP": {"attack": 0.5, "defense": 0.4},
                "SCOP": {"attack": 0.5, "defense": 0.6}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0.3},
                "COP": {"attack": 0, "defense": 0.4},
                "SCOP": {"attack": 0, "defense": 0.6}
            },
            "7": { //Arty
                "D2D": {"attack": 0.3, "defense": 0.3},
                "COP": {"attack": 0.5, "defense": 0.4},
                "SCOP": {"attack": 0.5, "defense": 0.6}
            },
            "8": { //Rocket
                "D2D": {"attack": 0.3, "defense": 0.3},
                "COP": {"attack": 0.5, "defense": 0.4},
                "SCOP": {"attack": 0.5, "defense": 0.6}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0.3, "defense": 0.3},
                "COP": {"attack": 0.5, "defense": 0.4},
                "SCOP": {"attack": 0.5, "defense": 0.6}
            },
            "10": { //Missile
                "D2D": {"attack": 0.3, "defense": 0.3},
                "COP": {"attack": 0.5, "defense": 0.4},
                "SCOP": {"attack": 0.5, "defense": 0.6}
            },
            "11": { //Fighter
                "D2D": {"attack": 0.3, "defense": 0.3},
                "COP": {"attack": 0.5, "defense": 0.4},
                "SCOP": {"attack": 0.5, "defense": 0.6}
            },
            "12": { //Bomber
                "D2D": {"attack": 0.3, "defense": 0.3},
                "COP": {"attack": 0.5, "defense": 0.4},
                "SCOP": {"attack": 0.5, "defense": 0.6}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0.3, "defense": 0.3},
                "COP": {"attack": 0.5, "defense": 0.4},
                "SCOP": {"attack": 0.5, "defense": 0.6}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0.3},
                "COP": {"attack": 0, "defense": 0.4},
                "SCOP": {"attack": 0, "defense": 0.6}
            },
            "15": { //Battleship
                "D2D": {"attack": 0.3, "defense": 0.3},
                "COP": {"attack": 0.5, "defense": 0.4},
                "SCOP": {"attack": 0.5, "defense": 0.6}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0.3, "defense": 0.3},
                "COP": {"attack": 0.5, "defense": 0.4},
                "SCOP": {"attack": 0.5, "defense": 0.6}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0.3},
                "COP": {"attack": 0, "defense": 0.4},
                "SCOP": {"attack": 0, "defense": 0.6}
            },
            "18": { //Sub
                "D2D": {"attack": 0.3, "defense": 0.3},
                "COP": {"attack": 0.5, "defense": 0.4},
                "SCOP": {"attack": 0.5, "defense": 0.6}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0.3},
                "COP": {"attack": 0, "defense": 0.4},
                "SCOP": {"attack": 0, "defense": 0.6}
            },
            "29": { //Carrier
                "D2D": {"attack": 0.3, "defense": 0.3},
                "COP": {"attack": 0.5, "defense": 0.4},
                "SCOP": {"attack": 0.5, "defense": 0.6}
            },
            "30": { //Stealth
                "D2D": {"attack": 0.3, "defense": 0.3},
                "COP": {"attack": 0.5, "defense": 0.4},
                "SCOP": {"attack": 0.5, "defense": 0.6}
            },
            "46": { //Neotank
                "D2D": {"attack": 0.3, "defense": 0.3},
                "COP": {"attack": 0.5, "defense": 0.4},
                "SCOP": {"attack": 0.5, "defense": 0.6}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0.3, "defense": 0.3},
                "COP": {"attack": 0.5, "defense": 0.4},
                "SCOP": {"attack": 0.5, "defense": 0.6}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0.3},
                "COP": {"attack": 0, "defense": 0.4},
                "SCOP": {"attack": 0, "defense": 0.6}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0.3, "defense": 0.3},
                "COP": {"attack": 0.5, "defense": 0.4},
                "SCOP": {"attack": 0.5, "defense": 0.6}
            }
        }
    },
    "sensei": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0.4, "defense": 0},
                "COP": {"attack": 0.5, "defense": 0.1},
                "SCOP": {"attack": 0.5, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0.4, "defense": 0},
                "COP": {"attack": 0.5, "defense": 0.1},
                "SCOP": {"attack": 0.5, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0.5, "defense": 0},
                "COP": {"attack": 0.75, "defense": 0.1},
                "SCOP": {"attack": 0.75, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            }
        }
    },
    "sonja": {
        "Global": {
            "D2D": {"counter_bonus": 0.5, "good_luck": 9, "bad_luck": 9, "unit_cost": 1},
            "COP": {"counter_bonus": 0.5, "good_luck": 9, "bad_luck": 9, "unit_cost": 1},
            "SCOP": {"counter_bonus": 0, "good_luck": 9, "bad_luck": 9, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            }
        }
    },
    "adder": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            }
        }
    },
    "flak": {
        "Global": {
            "D2D": {"good_luck": 24, "bad_luck": 9, "unit_cost": 1},
            "COP": {"good_luck": 49, "bad_luck": 19, "unit_cost": 1},
            "SCOP": {"good_luck": 89, "bad_luck": 39, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            }
        }
    },
    "hawke": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.2, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.2, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.2, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.2, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.2, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.2, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.2, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.2, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.2, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.2, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.2, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.2, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.2, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.2, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.2, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.2, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.2, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.2, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.2, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0.1, "defense": 0},
                "COP": {"attack": 0.2, "defense": 0.1},
                "SCOP": {"attack": 0.2, "defense": 0.1}
            }
        }
    },
    "jugger": {
        "Global": {
            "D2D": {"good_luck": 29, "bad_luck": 14, "unit_cost": 1},
            "COP": {"good_luck": 54, "bad_luck": 24, "unit_cost": 1},
            "SCOP": {"good_luck": 94, "bad_luck": 44, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            }
        }
    },
    "kindle": {
        "Global": {
            "D2D": {"attack_bonus_prop": 0.4, "good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"attack_bonus_prop": 0.8, "good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": {"attack_bonus_prop": 1.3, "good_luck": 9, "bad_luck": 0, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            }
        }
    },
    "koal": {
        "Global": {
            "D2D": {"attack_bonus_road": 0.1, "good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"attack_bonus_road": 0.2, "good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": {"attack_bonus_road": 0.3, "good_luck": 9, "bad_luck": 0, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            }
        }
    },
    "lash": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            }
        }
    },
    "sturm": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1}
        },
        "Missile": {
            "COP": {"unit_value": 4},
            "SCOP": {"unit_value": 8}
        },
        "Units": {
            "1": { //Infantry
                "D2D": {"attack": -0.2, "defense": 0.2},
                "COP": {"attack": -0.1, "defense": 0.3},
                "SCOP": {"attack": -0.1, "defense": 0.3}
            },
            "2": { //Mech
                "D2D": {"attack": -0.2, "defense": 0.2},
                "COP": {"attack": -0.1, "defense": 0.3},
                "SCOP": {"attack": -0.1, "defense": 0.3}
            },
            "3": { //Md.Tank
                "D2D": {"attack": -0.2, "defense": 0.2},
                "COP": {"attack": -0.1, "defense": 0.3},
                "SCOP": {"attack": -0.1, "defense": 0.3}
            },
            "4": { //Tank
                "D2D": {"attack": -0.2, "defense": 0.2},
                "COP": {"attack": -0.1, "defense": 0.3},
                "SCOP": {"attack": -0.1, "defense": 0.3}
            },
            "5": { //Recon
                "D2D": {"attack": -0.2, "defense": 0.2},
                "COP": {"attack": -0.1, "defense": 0.3},
                "SCOP": {"attack": -0.1, "defense": 0.3}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0.2},
                "COP": {"attack": 0, "defense": 0.3},
                "SCOP": {"attack": 0, "defense": 0.3}
            },
            "7": { //Arty
                "D2D": {"attack": -0.2, "defense": 0.2},
                "COP": {"attack": -0.1, "defense": 0.3},
                "SCOP": {"attack": -0.1, "defense": 0.3}
            },
            "8": { //Rocket
                "D2D": {"attack": -0.2, "defense": 0.2},
                "COP": {"attack": -0.1, "defense": 0.3},
                "SCOP": {"attack": -0.1, "defense": 0.3}
            },
            "9": { //Anti-Air
                "D2D": {"attack": -0.2, "defense": 0.2},
                "COP": {"attack": -0.1, "defense": 0.3},
                "SCOP": {"attack": -0.1, "defense": 0.3}
            },
            "10": { //Missile
                "D2D": {"attack": -0.2, "defense": 0.2},
                "COP": {"attack": -0.1, "defense": 0.3},
                "SCOP": {"attack": -0.1, "defense": 0.3}
            },
            "11": { //Fighter
                "D2D": {"attack": -0.2, "defense": 0.2},
                "COP": {"attack": -0.1, "defense": 0.3},
                "SCOP": {"attack": -0.1, "defense": 0.3}
            },
            "12": { //Bomber
                "D2D": {"attack": -0.2, "defense": 0.2},
                "COP": {"attack": -0.1, "defense": 0.3},
                "SCOP": {"attack": -0.1, "defense": 0.3}
            },
            "13": { //B-Copter
                "D2D": {"attack": -0.2, "defense": 0.2},
                "COP": {"attack": -0.1, "defense": 0.3},
                "SCOP": {"attack": -0.1, "defense": 0.3}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0.2},
                "COP": {"attack": 0, "defense": 0.3},
                "SCOP": {"attack": 0, "defense": 0.3}
            },
            "15": { //Battleship
                "D2D": {"attack": -0.2, "defense": 0.2},
                "COP": {"attack": -0.1, "defense": 0.3},
                "SCOP": {"attack": -0.1, "defense": 0.3}
            },
            "16": { //Cruiser
                "D2D": {"attack": -0.2, "defense": 0.2},
                "COP": {"attack": -0.1, "defense": 0.3},
                "SCOP": {"attack": -0.1, "defense": 0.3}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0.2},
                "COP": {"attack": 0, "defense": 0.3},
                "SCOP": {"attack": 0, "defense": 0.3}
            },
            "18": { //Sub
                "D2D": {"attack": -0.2, "defense": 0.2},
                "COP": {"attack": -0.1, "defense": 0.3},
                "SCOP": {"attack": -0.1, "defense": 0.3}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0.2},
                "COP": {"attack": 0, "defense": 0.3},
                "SCOP": {"attack": 0, "defense": 0.3}
            },
            "29": { //Carrier
                "D2D": {"attack": -0.2, "defense": 0.2},
                "COP": {"attack": -0.1, "defense": 0.3},
                "SCOP": {"attack": -0.1, "defense": 0.3}
            },
            "30": { //Stealth
                "D2D": {"attack": -0.2, "defense": 0.2},
                "COP": {"attack": -0.1, "defense": 0.3},
                "SCOP": {"attack": -0.1, "defense": 0.3}
            },
            "46": { //Neotank
                "D2D": {"attack": -0.2, "defense": 0.2},
                "COP": {"attack": -0.1, "defense": 0.3},
                "SCOP": {"attack": -0.1, "defense": 0.3}
            },
            "960900": { //Piperunner
                "D2D": {"attack": -0.2, "defense": 0.2},
                "COP": {"attack": -0.1, "defense": 0.3},
                "SCOP": {"attack": -0.1, "defense": 0.3}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0.2},
                "COP": {"attack": 0, "defense": 0.3},
                "SCOP": {"attack": 0, "defense": 0.3}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": -0.2, "defense": 0.2},
                "COP": {"attack": -0.1, "defense": 0.3},
                "SCOP": {"attack": -0.1, "defense": 0.3}
            }
        }
    },
    "vonbolt": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": null,
            "SCOP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1}
        },
        "Units": {
            "1": { //Infantry
                "D2D": {"attack": 0.1, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0.2, "defense": 0.2}
            },
            "2": { //Mech
                "D2D": {"attack": 0.1, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0.2, "defense": 0.2}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0.1, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0.2, "defense": 0.2}
            },
            "4": { //Tank
                "D2D": {"attack": 0.1, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0.2, "defense": 0.2}
            },
            "5": { //Recon
                "D2D": {"attack": 0.1, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0.2, "defense": 0.2}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0, "defense": 0.2}
            },
            "7": { //Arty
                "D2D": {"attack": 0.1, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0.2, "defense": 0.2}
            },
            "8": { //Rocket
                "D2D": {"attack": 0.1, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0.2, "defense": 0.2}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0.1, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0.2, "defense": 0.2}
            },
            "10": { //Missile
                "D2D": {"attack": 0.1, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0.2, "defense": 0.2}
            },
            "11": { //Fighter
                "D2D": {"attack": 0.1, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0.2, "defense": 0.2}
            },
            "12": { //Bomber
                "D2D": {"attack": 0.1, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0.2, "defense": 0.2}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0.1, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0.2, "defense": 0.2}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0, "defense": 0.2}
            },
            "15": { //Battleship
                "D2D": {"attack": 0.1, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0.2, "defense": 0.2}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0.1, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0.2, "defense": 0.2}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0, "defense": 0.2}
            },
            "18": { //Sub
                "D2D": {"attack": 0.1, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0.2, "defense": 0.2}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0, "defense": 0.2}
            },
            "29": { //Carrier
                "D2D": {"attack": 0.1, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0.2, "defense": 0.2}
            },
            "30": { //Stealth
                "D2D": {"attack": 0.1, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0.2, "defense": 0.2}
            },
            "46": { //Neotank
                "D2D": {"attack": 0.1, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0.2, "defense": 0.2}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0.1, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0.2, "defense": 0.2}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0, "defense": 0.2}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0.1, "defense": 0.1},
                "COP": null,
                "SCOP": {"attack": 0.2, "defense": 0.2}
            }
        }
    },
    "cloneandy": {
		"Global": {
			"D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
			"COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
			"SCOP": null
		},
		"Units":{
			"1": { //Infantry
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0.1, "defense": 0.1},
				"SCOP": null
			},
			"2": { //Mech
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0.1, "defense": 0.1},
				"SCOP": null
			},
			"3": { //Md.Tank
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0.1, "defense": 0.1},
				"SCOP": null
			},
			"4": { //Tank
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0.1, "defense": 0.1},
				"SCOP": null
			},
			"5": { //Recon
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0.1, "defense": 0.1},
				"SCOP": null
			},
			"6": { //APC
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0, "defense": 0.1},
				"SCOP": null
			},
			"7": { //Arty
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0.1, "defense": 0.1},
				"SCOP": null
			},
			"8": { //Rocket
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0.1, "defense": 0.1},
				"SCOP": null
			},
			"9": { //Anti-Air
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0.1, "defense": 0.1},
				"SCOP": null
			},
			"10": { //Missile
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0.1, "defense": 0.1},
				"SCOP": null
			},
			"11": { //Fighter
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0.1, "defense": 0.1},
				"SCOP": null
			},
			"12": { //Bomber
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0.1, "defense": 0.1},
				"SCOP": null
			},
			"13": { //B-Copter
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0.1, "defense": 0.1},
				"SCOP": null
			},
			"14": { //T-Copter
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0, "defense": 0.1},
				"SCOP": null
			},
			"15": { //Battleship
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0.1, "defense": 0.1},
				"SCOP": null
			},
			"16": { //Cruiser
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0.1, "defense": 0.1},
				"SCOP": null
			},
			"17": { //Lander
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0, "defense": 0.1},
				"SCOP": null
			},
			"18": { //Sub
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0.1, "defense": 0.1},
				"SCOP": null
			},
			"28": { //Black Boat
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0, "defense": 0.1},
				"SCOP": null
			},
			"29": { //Carrier
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0.1, "defense": 0.1},
				"SCOP": null
			},
			"30": { //Stealth
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0.1, "defense": 0.1},
				"SCOP": null
			},
			"46": { //Neotank
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0.1, "defense": 0.1},
				"SCOP": null
			},
			"960900": { //Piperunner
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0.1, "defense": 0.1},
				"SCOP": null
			},
			"968731": { //Black Bomb
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0, "defense": 0.1},
				"SCOP": null
			},
			"1141438": { //Mega Tank
				"D2D": {"attack": 0, "defense": 0},
				"COP": {"attack": 0.1, "defense": 0.1},
				"SCOP": null
			}
		}
	},
    "campaignsturm": {
		"Global": {
			"D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
			"COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
			"SCOP": null
		},
		"Units":{
			"1": { //Infantry
				"D2D": {"attack": 0.3, "defense": -0.2},
				"COP": {"attack": 0.5, "defense": -0.1},
				"SCOP": null
			},
			"2": { //Mech
				"D2D": {"attack": 0.3, "defense": -0.2},
				"COP": {"attack": 0.5, "defense": -0.1},
				"SCOP": null
			},
			"3": { //Md.Tank
				"D2D": {"attack": 0.3, "defense": -0.2},
				"COP": {"attack": 0.5, "defense": -0.1},
				"SCOP": null
			},
			"4": { //Tank
				"D2D": {"attack": 0.3, "defense": -0.2},
				"COP": {"attack": 0.5, "defense": -0.1},
				"SCOP": null
			},
			"5": { //Recon
				"D2D": {"attack": 0.3, "defense": -0.2},
				"COP": {"attack": 0.5, "defense": -0.1},
				"SCOP": null
			},
			"6": { //APC
				"D2D": {"attack": 0, "defense": -0.2},
				"COP": {"attack": 0, "defense": -0.1},
				"SCOP": null
			},
			"7": { //Arty
				"D2D": {"attack": 0.3, "defense": -0.2},
				"COP": {"attack": 0.5, "defense": -0.1},
				"SCOP": null
			},
			"8": { //Rocket
				"D2D": {"attack": 0.3, "defense": -0.2},
				"COP": {"attack": 0.5, "defense": -0.1},
				"SCOP": null
			},
			"9": { //Anti-Air
				"D2D": {"attack": 0.3, "defense": -0.2},
				"COP": {"attack": 0.5, "defense": -0.1},
				"SCOP": null
			},
			"10": { //Missile
				"D2D": {"attack": 0.3, "defense": -0.2},
				"COP": {"attack": 0.5, "defense": -0.1},
				"SCOP": null
			},
			"11": { //Fighter
				"D2D": {"attack": 0.3, "defense": -0.2},
				"COP": {"attack": 0.5, "defense": -0.1},
				"SCOP": null
			},
			"12": { //Bomber
				"D2D": {"attack": 0.3, "defense": -0.2},
				"COP": {"attack": 0.5, "defense": -0.1},
				"SCOP": null
			},
			"13": { //B-Copter
				"D2D": {"attack": 0.3, "defense": -0.2},
				"COP": {"attack": 0.5, "defense": -0.1},
				"SCOP": null
			},
			"14": { //T-Copter
				"D2D": {"attack": 0, "defense": -0.2},
				"COP": {"attack": 0, "defense": -0.1},
				"SCOP": null
			},
			"15": { //Battleship
				"D2D": {"attack": 0.3, "defense": -0.2},
				"COP": {"attack": 0.5, "defense": -0.1},
				"SCOP": null
			},
			"16": { //Cruiser
				"D2D": {"attack": 0.3, "defense": -0.2},
				"COP": {"attack": 0.5, "defense": -0.1},
				"SCOP": null
			},
			"17": { //Lander
				"D2D": {"attack": 0, "defense": -0.2},
				"COP": {"attack": 0, "defense": -0.1},
				"SCOP": null
			},
			"18": { //Sub
				"D2D": {"attack": 0.3, "defense": -0.2},
				"COP": {"attack": 0.5, "defense": -0.1},
				"SCOP": null
			},
			"28": { //Black Boat
				"D2D": {"attack": 0.3, "defense": -0.2},
				"COP": {"attack": 0.5, "defense": -0.1},
				"SCOP": null
			},
			"29": { //Carrier
				"D2D": {"attack": 0.3, "defense": -0.2},
				"COP": {"attack": 0.5, "defense": -0.1},
				"SCOP": null
			},
			"30": { //Stealth
				"D2D": {"attack": 0.3, "defense": -0.2},
				"COP": {"attack": 0.5, "defense": -0.1},
				"SCOP": null
			},
			"46": { //Neotank
				"D2D": {"attack": 0.3, "defense": -0.2},
				"COP": {"attack": 0.5, "defense": -0.1},
				"SCOP": null
			},
			"960900": { //Piperunner
				"D2D": {"attack": 0.3, "defense": -0.2},
				"COP": {"attack": 0.5, "defense": -0.1},
				"SCOP": null
			},
			"968731": { //Black Bomb
				"D2D": {"attack": 0, "defense": -0.2},
				"COP": {"attack": 0, "defense": -0.1},
				"SCOP": null
			},
			"1141438": { //Mega Tank
				"D2D": {"attack": 0.3, "defense": -0.2},
				"COP": {"attack": 0.5, "defense": -0.1},
				"SCOP": null
			}
		}
	},
    "aw1drake": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": null
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "4": { //Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "5": { //Recon
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": null
            },
            "7": { //Arty
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "8": { //Rocket
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "10": { //Missile
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "11": { //Fighter
                "D2D": {"attack": -0.2, "defense": 0},
                "COP": {"attack": -0.1, "defense": 0.1},
                "SCOP": null
            },
            "12": { //Bomber
                "D2D": {"attack": -0.2, "defense": 0},
                "COP": {"attack": -0.1, "defense": 0.1},
                "SCOP": null
            },
            "13": { //B-Copter
                "D2D": {"attack": -0.2, "defense": 0},
                "COP": {"attack": -0.1, "defense": 0.1},
                "SCOP": null
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": null
            },
            "15": { //Battleship
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "16": { //Cruiser
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": null
            },
            "18": { //Sub
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": null
            },
            "29": { //Carrier
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "30": { //Stealth
                "D2D": {"attack": -0.2, "defense": 0},
                "COP": {"attack": -0.1, "defense": 0.1},
                "SCOP": null
            },
            "46": { //Neotank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": null
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            }
        }
    },
    "aw1olaf": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": null
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "4": { //Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "5": { //Recon
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": null
            },
            "7": { //Arty
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "8": { //Rocket
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "10": { //Missile
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "11": { //Fighter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "12": { //Bomber
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "13": { //B-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": null
            },
            "15": { //Battleship
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "16": { //Cruiser
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": null
            },
            "18": { //Sub
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": null
            },
            "29": { //Carrier
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "30": { //Stealth
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "46": { //Neotank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": null
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            }
        }
    },
    "aw1max": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": null
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": null
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0.5, "defense": 0},
                "COP": {"attack": 0.87, "defense": 0.1},
                "SCOP": null
            },
            "4": { //Tank
                "D2D": {"attack": 0.5, "defense": 0},
                "COP": {"attack": 0.87, "defense": 0.1},
                "SCOP": null
            },
            "5": { //Recon
                "D2D": {"attack": 0.5, "defense": 0},
                "COP": {"attack": 0.87, "defense": 0.1},
                "SCOP": null
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": null
            },
            "7": { //Arty
                "D2D": {"attack": -0.1, "defense": -0.1},
                "COP": {"attack": 0, "defense": 0},
                "SCOP": null
            },
            "8": { //Rocket
                "D2D": {"attack": -0.1, "defense": -0.1},
                "COP": {"attack": 0, "defense": 0},
                "SCOP": null
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0.5, "defense": 0},
                "COP": {"attack": 0.87, "defense": 0.1},
                "SCOP": null
            },
            "10": { //Missile
                "D2D": {"attack": -0.1, "defense": -0.1},
                "COP": {"attack": 0, "defense": 0},
                "SCOP": null
            },
            "11": { //Fighter
                "D2D": {"attack": 0.5, "defense": 0},
                "COP": {"attack": 0.87, "defense": 0.1},
                "SCOP": null
            },
            "12": { //Bomber
                "D2D": {"attack": 0.5, "defense": 0},
                "COP": {"attack": 0.87, "defense": 0.1},
                "SCOP": null
            },
            "13": { //B-Copter
                "D2D": {"attack": 0.5, "defense": 0},
                "COP": {"attack": 0.87, "defense": 0.1},
                "SCOP": null
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": null
            },
            "15": { //Battleship
                "D2D": {"attack": -0.1, "defense": -0.1},
                "COP": {"attack": 0, "defense": 0},
                "SCOP": null
            },
            "16": { //Cruiser
                "D2D": {"attack": 0.5, "defense": 0},
                "COP": {"attack": 0.87, "defense": 0.1},
                "SCOP": null
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": null
            },
            "18": { //Sub
                "D2D": {"attack": 0.5, "defense": 0},
                "COP": {"attack": 0.87, "defense": 0.1},
                "SCOP": null
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": null
            },
            "29": { //Carrier
                "D2D": {"attack": -0.1, "defense": -0.1},
                "COP": {"attack": 0, "defense": 0},
                "SCOP": null
            },
            "30": { //Stealth
                "D2D": {"attack": 0.5, "defense": 0},
                "COP": {"attack": 0.87, "defense": 0.1},
                "SCOP": null
            },
            "46": { //Neotank
                "D2D": {"attack": 0.5, "defense": 0},
                "COP": {"attack": 0.87, "defense": 0.1},
                "SCOP": null
            },
            "960900": { //Piperunner
                "D2D": {"attack": -0.1, "defense": -0.1},
                "COP": {"attack": 0, "defense": 0},
                "SCOP": null
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": null
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0.5, "defense": 0},
                "COP": {"attack": 0.87, "defense": 0.1},
                "SCOP": null
            }
        }
    },
    "dsjess": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.4, "defense": 0.1},
                "SCOP": {"attack": 0.6, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.4, "defense": 0.1},
                "SCOP": {"attack": 0.6, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.4, "defense": 0.1},
                "SCOP": {"attack": 0.6, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.4, "defense": 0.1},
                "SCOP": {"attack": 0.6, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.4, "defense": 0.1},
                "SCOP": {"attack": 0.6, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.4, "defense": 0.1},
                "SCOP": {"attack": 0.6, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.4, "defense": 0.1},
                "SCOP": {"attack": 0.6, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": -0.1, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.4, "defense": 0.1},
                "SCOP": {"attack": 0.6, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.4, "defense": 0.1},
                "SCOP": {"attack": 0.6, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0.2, "defense": 0},
                "COP": {"attack": 0.4, "defense": 0.1},
                "SCOP": {"attack": 0.6, "defense": 0.1}
            }
        }
    },
    "dskanbei": {
        "Global": {
            "D2D": {"counter_bonus": 0, "good_luck": 9, "bad_luck": 0, "unit_cost": 1.2},
            "COP": {"counter_bonus": 0, "good_luck": 9, "bad_luck": 0, "unit_cost": 1.2},
            "SCOP": {"counter_bonus": 1, "good_luck": 9, "bad_luck": 0, "unit_cost": 1.2}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0.2, "defense": 0.2},
                "COP": {"attack": 0.4, "defense": 0.3},
                "SCOP": {"attack": 0.4, "defense": 0.5}
            },
            "2": { //Mech
                "D2D": {"attack": 0.2, "defense": 0.2},
                "COP": {"attack": 0.4, "defense": 0.3},
                "SCOP": {"attack": 0.4, "defense": 0.5}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0.2, "defense": 0.2},
                "COP": {"attack": 0.4, "defense": 0.3},
                "SCOP": {"attack": 0.4, "defense": 0.5}
            },
            "4": { //Tank
                "D2D": {"attack": 0.2, "defense": 0.2},
                "COP": {"attack": 0.4, "defense": 0.3},
                "SCOP": {"attack": 0.4, "defense": 0.5}
            },
            "5": { //Recon
                "D2D": {"attack": 0.2, "defense": 0.2},
                "COP": {"attack": 0.4, "defense": 0.3},
                "SCOP": {"attack": 0.4, "defense": 0.5}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0.2},
                "COP": {"attack": 0, "defense": 0.3},
                "SCOP": {"attack": 0, "defense": 0.5}
            },
            "7": { //Arty
                "D2D": {"attack": 0.2, "defense": 0.2},
                "COP": {"attack": 0.4, "defense": 0.3},
                "SCOP": {"attack": 0.4, "defense": 0.5}
            },
            "8": { //Rocket
                "D2D": {"attack": 0.2, "defense": 0.2},
                "COP": {"attack": 0.4, "defense": 0.3},
                "SCOP": {"attack": 0.4, "defense": 0.5}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0.2, "defense": 0.2},
                "COP": {"attack": 0.4, "defense": 0.3},
                "SCOP": {"attack": 0.4, "defense": 0.5}
            },
            "10": { //Missile
                "D2D": {"attack": 0.2, "defense": 0.2},
                "COP": {"attack": 0.4, "defense": 0.3},
                "SCOP": {"attack": 0.4, "defense": 0.5}
            },
            "11": { //Fighter
                "D2D": {"attack": 0.2, "defense": 0.2},
                "COP": {"attack": 0.4, "defense": 0.3},
                "SCOP": {"attack": 0.4, "defense": 0.5}
            },
            "12": { //Bomber
                "D2D": {"attack": 0.2, "defense": 0.2},
                "COP": {"attack": 0.4, "defense": 0.3},
                "SCOP": {"attack": 0.4, "defense": 0.5}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0.2, "defense": 0.2},
                "COP": {"attack": 0.4, "defense": 0.3},
                "SCOP": {"attack": 0.4, "defense": 0.5}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0.2},
                "COP": {"attack": 0, "defense": 0.3},
                "SCOP": {"attack": 0, "defense": 0.5}
            },
            "15": { //Battleship
                "D2D": {"attack": 0.2, "defense": 0.2},
                "COP": {"attack": 0.4, "defense": 0.3},
                "SCOP": {"attack": 0.4, "defense": 0.5}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0.2, "defense": 0.2},
                "COP": {"attack": 0.4, "defense": 0.3},
                "SCOP": {"attack": 0.4, "defense": 0.5}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0.2},
                "COP": {"attack": 0, "defense": 0.3},
                "SCOP": {"attack": 0, "defense": 0.5}
            },
            "18": { //Sub
                "D2D": {"attack": 0.2, "defense": 0.2},
                "COP": {"attack": 0.4, "defense": 0.3},
                "SCOP": {"attack": 0.4, "defense": 0.5}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0.2},
                "COP": {"attack": 0, "defense": 0.3},
                "SCOP": {"attack": 0, "defense": 0.5}
            },
            "29": { //Carrier
                "D2D": {"attack": 0.2, "defense": 0.2},
                "COP": {"attack": 0.4, "defense": 0.3},
                "SCOP": {"attack": 0.4, "defense": 0.5}
            },
            "30": { //Stealth
                "D2D": {"attack": 0.2, "defense": 0.2},
                "COP": {"attack": 0.4, "defense": 0.3},
                "SCOP": {"attack": 0.4, "defense": 0.5}
            },
            "46": { //Neotank
                "D2D": {"attack": 0.2, "defense": 0.2},
                "COP": {"attack": 0.4, "defense": 0.3},
                "SCOP": {"attack": 0.4, "defense": 0.5}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0.2, "defense": 0.2},
                "COP": {"attack": 0.4, "defense": 0.3},
                "SCOP": {"attack": 0.4, "defense": 0.5}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0.2},
                "COP": {"attack": 0, "defense": 0.3},
                "SCOP": {"attack": 0, "defense": 0.5}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0.2, "defense": 0.2},
                "COP": {"attack": 0.4, "defense": 0.3},
                "SCOP": {"attack": 0.4, "defense": 0.5}
            }
        }
    },
    "dsolaf": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "COP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1},
            "SCOP": {"good_luck": 9, "bad_luck": 0, "unit_cost": 1}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            }
        }
    },
    "dssonja": {
        "Global": {
            "D2D": {"good_luck": 9, "bad_luck": 4, "unit_cost": 1, "terrain_star_penalty": 1},
            "COP": {"good_luck": 9, "bad_luck": 4, "unit_cost": 1, "terrain_star_penalty": 2},
            "SCOP": {"good_luck": 9, "bad_luck": 4, "unit_cost": 1, "terrain_star_penalty": 3}
        },
        "Units":{
            "1": { //Infantry
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "2": { //Mech
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "3": { //Md.Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "4": { //Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "5": { //Recon
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "6": { //APC
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "7": { //Arty
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "8": { //Rocket
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "9": { //Anti-Air
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "10": { //Missile
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "11": { //Fighter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "12": { //Bomber
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "13": { //B-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "14": { //T-Copter
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "15": { //Battleship
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "16": { //Cruiser
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "17": { //Lander
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "18": { //Sub
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "28": { //Black Boat
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "29": { //Carrier
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "30": { //Stealth
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "46": { //Neotank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "960900": { //Piperunner
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            },
            "968731": { //Black Bomb
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0, "defense": 0.1},
                "SCOP": {"attack": 0, "defense": 0.1}
            },
            "1141438": { //Mega Tank
                "D2D": {"attack": 0, "defense": 0},
                "COP": {"attack": 0.1, "defense": 0.1},
                "SCOP": {"attack": 0.1, "defense": 0.1}
            }
        }
    },
};
const AMMO_USE = [
    [0, 9, 6, 7, 13, 15, 28, 968731, 12, 29, 16, 11, 1, 17, 3, 2, 1141438, 10, 46, 960900, 5, 8, 30, 18, 14, 4],
    [9, 1, 1, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1],
    [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [7, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1],
    [13, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1],
    [15, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1],
    [28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [968731, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [12, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1],
    [29, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0],
    [16, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
    [11, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0],
    [1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1],
    [17, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [3, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1],
    [2, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1],
    [1141438, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1],
    [10, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0],
    [46, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1],
    [960900, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [5, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1],
    [8, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1],
    [30, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [18, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
    [14, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [4, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1]
];
const PRIMARY_DAMAGE = [
    [0, 9, 6, 7, 13, 15, 28, 968731, 12, 29, 16, 11, 1, 17, 3, 2, 1141438, 10, 46, 960900, 5, 8, 30, 18, 14, 4],
    [9, 45, 50, 50, 120, 0, 0, 120, 75, 0, 0, 65, 105, 0, 10, 105, 1, 55, 5, 25, 60, 55, 75, 0, 120, 25],
    [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [7, 75, 70, 75, 0, 40, 55, 0, 0, 45, 65, 0, 90, 55, 45, 85, 15, 80, 40, 70, 80, 80, 0, 60, 0, 70],
    [13, 25, 60, 65, 65, 25, 25, 0, 0, 25, 55, 0, 75, 25, 25, 75, 10, 65, 20, 55, 55, 65, 0, 25, 95, 55],
    [15, 85, 80, 80, 0, 50, 95, 0, 0, 60, 95, 0, 95, 95, 55, 90, 25, 90, 50, 80, 90, 85, 0, 95, 0, 80],
    [28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [968731, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [12, 95, 105, 105, 0, 75, 95, 0, 0, 75, 85, 0, 110, 95, 95, 110, 35, 105, 90, 105, 105, 105, 0, 95, 0, 105],
    [29, 0, 0, 0, 115, 0, 0, 120, 100, 0, 0, 100, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 100, 0, 115, 0],
    [16, 0, 0, 0, 0, 0, 25, 0, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 90, 0, 0],
    [11, 0, 0, 0, 100, 0, 0, 120, 100, 0, 0, 55, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 85, 0, 100, 0],
    [1, 5, 14, 15, 7, 0, 0, 0, 0, 0, 0, 0, 55, 0, 1, 45, 1, 25, 1, 5, 12, 25, 0, 0, 30, 5],
    [17, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [3, 105, 105, 105, 12, 10, 35, 0, 0, 10, 45, 0, 105, 35, 55, 95, 25, 105, 45, 85, 105, 105, 0, 10, 45, 85],
    [2, 65, 75, 70, 9, 0, 0, 0, 0, 0, 0, 0, 65, 0, 15, 55, 5, 85, 15, 55, 85, 85, 0, 0, 35, 55],
    [1141438, 195, 195, 195, 22, 45, 105, 0, 0, 45, 65, 0, 135, 75, 125, 125, 65, 195, 115, 180, 195, 195, 0, 45, 55, 180],
    [10, 0, 0, 0, 120, 0, 0, 120, 100, 0, 0, 100, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 100, 0, 120, 0],
    [46, 115, 125, 115, 22, 15, 40, 0, 0, 15, 50, 0, 125, 40, 75, 115, 35, 125, 55, 105, 125, 125, 0, 15, 55, 105],
    [960900, 85, 80, 80, 105, 55, 60, 120, 75, 60, 60, 65, 95, 60, 55, 90, 25, 90, 50, 80, 90, 85, 75, 85, 105, 80],
    [5, 4, 45, 45, 10, 0, 0, 0, 0, 0, 0, 0, 70, 0, 1, 65, 1, 28, 1, 6, 35, 55, 0, 0, 35, 6],
    [8, 85, 80, 80, 0, 55, 60, 0, 0, 60, 85, 0, 95, 60, 55, 90, 25, 90, 50, 80, 90, 85, 0, 85, 0, 80],
    [30, 50, 85, 75, 85, 45, 65, 120, 70, 45, 35, 45, 90, 65, 70, 90, 15, 85, 60, 80, 85, 85, 55, 55, 95, 75],
    [18, 0, 0, 0, 0, 55, 95, 0, 0, 75, 25, 0, 0, 95, 0, 0, 0, 0, 0, 0, 0, 0, 0, 55, 0, 0],
    [14, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [4, 65, 75, 70, 10, 1, 10, 0, 0, 1, 5, 0, 75, 10, 15, 70, 10, 85, 15, 55, 85, 85, 0, 1, 40, 55]
];
const SECONDARY_DAMAGE = [
    [0, 9, 6, 7, 13, 15, 28, 968731, 12, 29, 16, 11, 1, 17, 3, 2, 1141438, 10, 46, 960900, 5, 8, 30, 18, 14, 4],
    [9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [13, 6, 20, 25, 65, 0, 0, 0, 0, 0, 0, 0, 75, 0, 1, 75, 1, 35, 1, 6, 30, 35, 0, 0, 95, 6],
    [15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [28, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [968731, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [29, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [16, 0, 0, 0, 115, 0, 0, 120, 65, 0, 0, 55, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 100, 0, 115, 0],
    [11, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [17, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [3, 7, 45, 45, 12, 0, 0, 0, 0, 0, 0, 0, 105, 0, 1, 95, 1, 35, 1, 8, 45, 55, 0, 0, 45, 8],
    [2, 6, 20, 32, 9, 0, 0, 0, 0, 0, 0, 0, 65, 0, 1, 55, 1, 35, 1, 6, 18, 35, 0, 0, 35, 6],
    [1141438, 17, 65, 65, 22, 0, 0, 0, 0, 0, 0, 0, 135, 0, 1, 125, 1, 55, 1, 10, 65, 75, 0, 0, 55, 10],
    [10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [46, 17, 65, 65, 22, 0, 0, 0, 0, 0, 0, 0, 125, 0, 1, 115, 1, 55, 1, 10, 65, 75, 0, 0, 55, 10],
    [960900, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [18, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [14, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [4, 5, 45, 45, 10, 0, 0, 0, 0, 0, 0, 0, 75, 0, 1, 70, 1, 30, 1, 6, 40, 55, 0, 0, 40, 6]
];
const CO_LIST = {
    andy: { co_name: "Andy", co_id: 1, page: 0, src: "terrain/aw2/dsandy.png?v=1" },
    grit: { co_name: "Grit", co_id: 2, page: 0, src: "terrain/aw2/dsgrit.png?v=1" },
    kanbei: { co_name: "Kanbei", co_id: 3, page: 0, src: "terrain/aw2/dskanbei.png?v=1" },
    drake: { co_name: "Drake", co_id: 5, page: 0, src: "terrain/aw2/dsdrake.png?v=1" },
    max: { co_name: "Max", co_id: 7, page: 0, src: "terrain/aw2/dsmax.png?v=1" },
    sami: { co_name: "Sami", co_id: 8, page: 0, src: "terrain/aw2/dssami.png?v=1" },
    olaf: { co_name: "Olaf", co_id: 9, page: 0, src: "terrain/aw2/dsolaf.png?v=1" },
    eagle: { co_name: "Eagle", co_id: 10, page: 0, src: "terrain/aw2/dseagle.png?v=1" },
    adder: { co_name: "Adder", co_id: 11, page: 0, src: "terrain/aw2/dsadder.png?v=1" },
    hawke: { co_name: "Hawke", co_id: 12, page: 0, src: "terrain/aw2/dshawke.png?v=1" },
    sensei: { co_name: "Sensei", co_id: 13, page: 0, src: "terrain/aw2/dssensei.png?v=1" },
    jess: { co_name: "Jess", co_id: 14, page: 0, src: "terrain/aw2/dsjess.png?v=1" },
    colin: { co_name: "Colin", co_id: 15, page: 0, src: "terrain/aw2/dscolin.png?v=1" },
    lash: { co_name: "Lash", co_id: 16, page: 0, src: "terrain/aw2/dslash.png?v=1" },
    hachi: { co_name: "Hachi", co_id: 17, page: 0, src: "terrain/aw2/dshachi.png?v=1" },
    sonja: { co_name: "Sonja", co_id: 18, page: 0, src: "terrain/aw2/dssonja.png?v=1" },
    sasha: { co_name: "Sasha", co_id: 19, page: 0, src: "terrain/aw2/dssasha.png?v=1" },
    grimm: { co_name: "Grimm", co_id: 20, page: 0, src: "terrain/aw2/dsgrimm.png?v=1" },
    koal: { co_name: "Koal", co_id: 21, page: 0, src: "terrain/aw2/dskoal.png?v=1" },
    jake: { co_name: "Jake", co_id: 22, page: 0, src: "terrain/aw2/dsjake.png?v=1" },
    kindle: { co_name: "Kindle", co_id: 23, page: 0, src: "terrain/aw2/dskindle.png?v=1" },
    nell: { co_name: "Nell", co_id: 24, page: 0, src: "terrain/aw2/dsnell.png?v=1" },
    flak: { co_name: "Flak", co_id: 25, page: 0, src: "terrain/aw2/dsflak.png?v=1" },
    jugger: { co_name: "Jugger", co_id: 26, page: 0, src: "terrain/aw2/dsjugger.png?v=1" },
    javier: { co_name: "Javier", co_id: 27, page: 0, src: "terrain/aw2/dsjavier.png?v=1" },
    rachel: { co_name: "Rachel", co_id: 28, page: 0, src: "terrain/aw2/dsrachel.png?v=1" },
    sturm: { co_name: "Sturm", co_id: 29, page: 0, src: "terrain/aw2/dssturm.png?v=1" },
    vonbolt: { co_name: "Von Bolt", co_id: 30, page: 0, src: "terrain/aw2/dsvonbolt.png?v=1" },

    cloneandy: { co_name: "Clone Andy", co_id: 31, page: 1, src: "terrain/co-portraits/2026-mac/cloneandy.png?v=1" },
    campaignsturm: { co_name: "Campaign Sturm", co_id: 32, page: 1, src: "terrain/co-portraits/2026-mac/campaign_sturm.png?v=1" },
    aw1drake: { co_name: "AW1 Drake", co_id: 33, page: 1, src: "terrain/co-portraits/2026-mac/aw1_drake.png?v=1" },
    aw1olaf: { co_name: "AW1 Olaf", co_id: 34, page: 1, src: "terrain/co-portraits/2026-mac/aw1_olaf.png?v=1" },
    aw1max: { co_name: "AW1 Max", co_id: 35, page: 1, src: "terrain/co-portraits/2026-mac/aw1_max.png?v=1" },
    dsjess: { co_name: "DS Jess", co_id: 36, page: 2, src: "terrain/co-portraits/2026-mac/ds_jess.png?v=1" },
    dskanbei: { co_name: "DS Kanbei", co_id: 37, page: 2, src: "terrain/co-portraits/2026-mac/ds_kanbei.png?v=1" },
    dsolaf: { co_name: "DS Olaf", co_id: 38, page: 2, src: "terrain/co-portraits/2026-mac/ds_olaf.png?v=1" },
    dssonja: { co_name: "DS Sonja", co_id: 39, page: 2, src: "terrain/co-portraits/2026-mac/ds_sonja.png?v=1" }
};
const TERRAIN_MENU_LIST = {
    "plain": {"terrain_name":"Plain","terrain_id":1,"terrain_defense":1},
    "mountain": {"terrain_name":"Mountain","terrain_id":2,"terrain_defense":4},
    "wood": {"terrain_name":"Wood","terrain_id":3,"terrain_defense":2},
    "hroad": {"terrain_name":"HRoad","terrain_id":15,"terrain_defense":0},
    "city": {"terrain_name":"?City","terrain_id":34,"terrain_defense":3},
    "hriver": {"terrain_name":"HRiver","terrain_id":4,"terrain_defense":0},
    "hbridge": {"terrain_name":"HBridge","terrain_id":26,"terrain_defense":0},
    "sea": {"terrain_name":"Sea","terrain_id":28,"terrain_defense":0},
    "hshoal": {"terrain_name":"HShoal","terrain_id":29,"terrain_defense":0},
    "reef": {"terrain_name":"Reef","terrain_id":33,"terrain_defense":1},
    "base": {"terrain_name":"?Base","terrain_id":35,"terrain_defense":3},
    "airport": {"terrain_name":"?Airport","terrain_id":36,"terrain_defense":3},
    "port": {"terrain_name":"?Port","terrain_id":37,"terrain_defense":3},
    "comtower": {"terrain_name":"?ComTower","terrain_id":133,"terrain_defense":3},
    "lab": {"terrain_name":"?Lab","terrain_id":145,"terrain_defense":3},
    "hq": {"terrain_name":"?HQ","terrain_id":42,"terrain_defense":4}
};
const TERRAIN_DATA = {
    "plain": {"terrain_name": "Plain", "terrain_id": 1, "terrain_defense": 1},
    "mountain": {"terrain_name": "Mountain", "terrain_id": 2, "terrain_defense": 4},
    "wood": {"terrain_name": "Wood", "terrain_id": 3, "terrain_defense": 2},
    "hriver": {"terrain_name": "HRiver", "terrain_id": 4, "terrain_defense": 0},
    "vriver": {"terrain_name": "VRiver", "terrain_id": 5, "terrain_defense": 0},
    "criver": {"terrain_name": "CRiver", "terrain_id": 6, "terrain_defense": 0},
    "esriver": {"terrain_name": "ESRiver", "terrain_id": 7, "terrain_defense": 0},
    "swriver": {"terrain_name": "SWRiver", "terrain_id": 8, "terrain_defense": 0},
    "wnriver": {"terrain_name": "WNRiver", "terrain_id": 9, "terrain_defense": 0},
    "neriver": {"terrain_name": "NERiver", "terrain_id": 10, "terrain_defense": 0},
    "eswriver": {"terrain_name": "ESWRiver", "terrain_id": 11, "terrain_defense": 0},
    "swnriver": {"terrain_name": "SWNRiver", "terrain_id": 12, "terrain_defense": 0},
    "wneriver": {"terrain_name": "WNERiver", "terrain_id": 13, "terrain_defense": 0},
    "nesriver": {"terrain_name": "NESRiver", "terrain_id": 14, "terrain_defense": 0},
    "hroad": {"terrain_name": "HRoad", "terrain_id": 15, "terrain_defense": 0},
    "vroad": {"terrain_name": "VRoad", "terrain_id": 16, "terrain_defense": 0},
    "croad": {"terrain_name": "CRoad", "terrain_id": 17, "terrain_defense": 0},
    "esroad": {"terrain_name": "ESRoad", "terrain_id": 18, "terrain_defense": 0},
    "swroad": {"terrain_name": "SWRoad", "terrain_id": 19, "terrain_defense": 0},
    "wnroad": {"terrain_name": "WNRoad", "terrain_id": 20, "terrain_defense": 0},
    "neroad": {"terrain_name": "NERoad", "terrain_id": 21, "terrain_defense": 0},
    "eswroad": {"terrain_name": "ESWRoad", "terrain_id": 22, "terrain_defense": 0},
    "swnroad": {"terrain_name": "SWNRoad", "terrain_id": 23, "terrain_defense": 0},
    "wneroad": {"terrain_name": "WNERoad", "terrain_id": 24, "terrain_defense": 0},
    "nesroad": {"terrain_name": "NESRoad", "terrain_id": 25, "terrain_defense": 0},
    "hbridge": {"terrain_name": "HBridge", "terrain_id": 26, "terrain_defense": 0},
    "vbridge": {"terrain_name": "VBridge", "terrain_id": 27, "terrain_defense": 0},
    "sea": {"terrain_name": "Sea", "terrain_id": 28, "terrain_defense": 0},
    "hshoal": {"terrain_name": "HShoal", "terrain_id": 29, "terrain_defense": 0},
    "hshoaln": {"terrain_name": "HShoalN", "terrain_id": 30, "terrain_defense": 0},
    "vshoal": {"terrain_name": "VShoal", "terrain_id": 31, "terrain_defense": 0},
    "vshoale": {"terrain_name": "VShoalE", "terrain_id": 32, "terrain_defense": 0},
    "reef": {"terrain_name": "Reef", "terrain_id": 33, "terrain_defense": 1},
    "neutralcity": {"terrain_name": "Neutral City", "terrain_id": 34, "terrain_defense": 3},
    "neutralbase": {"terrain_name": "Neutral Base", "terrain_id": 35, "terrain_defense": 3},
    "neutralairport": {"terrain_name": "Neutral Airport", "terrain_id": 36, "terrain_defense": 3},
    "neutralport": {"terrain_name": "Neutral Port", "terrain_id": 37, "terrain_defense": 3},
    "orangestarcity": {"terrain_name": "Orange Star City", "terrain_id": 38, "terrain_defense": 3},
    "orangestarbase": {"terrain_name": "Orange Star Base", "terrain_id": 39, "terrain_defense": 3},
    "orangestarairport": {"terrain_name": "Orange Star Airport", "terrain_id": 40, "terrain_defense": 3},
    "orangestarport": {"terrain_name": "Orange Star Port", "terrain_id": 41, "terrain_defense": 3},
    "orangestarhq": {"terrain_name": "Orange Star HQ", "terrain_id": 42, "terrain_defense": 4},
    "bluemooncity": {"terrain_name": "Blue Moon City", "terrain_id": 43, "terrain_defense": 3},
    "bluemoonbase": {"terrain_name": "Blue Moon Base", "terrain_id": 44, "terrain_defense": 3},
    "bluemoonairport": {"terrain_name": "Blue Moon Airport", "terrain_id": 45, "terrain_defense": 3},
    "bluemoonport": {"terrain_name": "Blue Moon Port", "terrain_id": 46, "terrain_defense": 3},
    "bluemoonhq": {"terrain_name": "Blue Moon HQ", "terrain_id": 47, "terrain_defense": 4},
    "greenearthcity": {"terrain_name": "Green Earth City", "terrain_id": 48, "terrain_defense": 3},
    "greenearthbase": {"terrain_name": "Green Earth Base", "terrain_id": 49, "terrain_defense": 3},
    "greenearthairport": {"terrain_name": "Green Earth Airport", "terrain_id": 50, "terrain_defense": 3},
    "greenearthport": {"terrain_name": "Green Earth Port", "terrain_id": 51, "terrain_defense": 3},
    "greenearthhq": {"terrain_name": "Green Earth HQ", "terrain_id": 52, "terrain_defense": 4},
    "yellowcometcity": {"terrain_name": "Yellow Comet City", "terrain_id": 53, "terrain_defense": 3},
    "yellowcometbase": {"terrain_name": "Yellow Comet Base", "terrain_id": 54, "terrain_defense": 3},
    "yellowcometairport": {"terrain_name": "Yellow Comet Airport", "terrain_id": 55, "terrain_defense": 3},
    "yellowcometport": {"terrain_name": "Yellow Comet Port", "terrain_id": 56, "terrain_defense": 3},
    "yellowcomethq": {"terrain_name": "Yellow Comet HQ", "terrain_id": 57, "terrain_defense": 4},
    "redfirecity": {"terrain_name": "Red Fire City", "terrain_id": 81, "terrain_defense": 3},
    "redfirebase": {"terrain_name": "Red Fire Base", "terrain_id": 82, "terrain_defense": 3},
    "redfireairport": {"terrain_name": "Red Fire Airport", "terrain_id": 83, "terrain_defense": 3},
    "redfireport": {"terrain_name": "Red Fire Port", "terrain_id": 84, "terrain_defense": 3},
    "redfirehq": {"terrain_name": "Red Fire HQ", "terrain_id": 85, "terrain_defense": 4},
    "greyskycity": {"terrain_name": "Grey Sky City", "terrain_id": 86, "terrain_defense": 3},
    "greyskybase": {"terrain_name": "Grey Sky Base", "terrain_id": 87, "terrain_defense": 3},
    "greyskyairport": {"terrain_name": "Grey Sky Airport", "terrain_id": 88, "terrain_defense": 3},
    "greyskyport": {"terrain_name": "Grey Sky Port", "terrain_id": 89, "terrain_defense": 3},
    "greyskyhq": {"terrain_name": "Grey Sky HQ", "terrain_id": 90, "terrain_defense": 4},
    "blackholecity": {"terrain_name": "Black Hole City", "terrain_id": 91, "terrain_defense": 3},
    "blackholebase": {"terrain_name": "Black Hole Base", "terrain_id": 92, "terrain_defense": 3},
    "blackholeairport": {"terrain_name": "Black Hole Airport", "terrain_id": 93, "terrain_defense": 3},
    "blackholeport": {"terrain_name": "Black Hole Port", "terrain_id": 94, "terrain_defense": 3},
    "blackholehq": {"terrain_name": "Black Hole HQ", "terrain_id": 95, "terrain_defense": 4},
    "vpipe": {"terrain_name": "VPipe", "terrain_id": 101, "terrain_defense": 0},
    "hpipe": {"terrain_name": "HPipe", "terrain_id": 102, "terrain_defense": 0},
    "nepipe": {"terrain_name": "NEPipe", "terrain_id": 103, "terrain_defense": 0},
    "espipe": {"terrain_name": "ESPipe", "terrain_id": 104, "terrain_defense": 0},
    "swpipe": {"terrain_name": "SWPipe", "terrain_id": 105, "terrain_defense": 0},
    "wnpipe": {"terrain_name": "WNPipe", "terrain_id": 106, "terrain_defense": 0},
    "npipeend": {"terrain_name": "NPipe End", "terrain_id": 107, "terrain_defense": 0},
    "epipeend": {"terrain_name": "EPipe End", "terrain_id": 108, "terrain_defense": 0},
    "spipeend": {"terrain_name": "SPipe End", "terrain_id": 109, "terrain_defense": 0},
    "wpipeend": {"terrain_name": "WPipe End", "terrain_id": 110, "terrain_defense": 0},
    "missilesilo": {"terrain_name": "Missile Silo", "terrain_id": 111, "terrain_defense": 3},
    "missilesiloempty": {"terrain_name": "Missile Silo Empty", "terrain_id": 112, "terrain_defense": 3},
    "hpipeseam": {"terrain_name": "HPipe Seam", "terrain_id": 113, "terrain_defense": 0},
    "vpipeseam": {"terrain_name": "VPipe Seam", "terrain_id": 114, "terrain_defense": 0},
    "hpiperubble": {"terrain_name": "HPipe Rubble", "terrain_id": 115, "terrain_defense": 1},
    "vpiperubble": {"terrain_name": "VPipe Rubble", "terrain_id": 116, "terrain_defense": 1},
    "amberblossomairport": {"terrain_name": "Amber Blossom Airport", "terrain_id": 117, "terrain_defense": 3},
    "amberblossombase": {"terrain_name": "Amber Blossom Base", "terrain_id": 118, "terrain_defense": 3},
    "amberblossomcity": {"terrain_name": "Amber Blossom City", "terrain_id": 119, "terrain_defense": 3},
    "amberblossomhq": {"terrain_name": "Amber Blossom HQ", "terrain_id": 120, "terrain_defense": 4},
    "amberblossomport": {"terrain_name": "Amber Blossom Port", "terrain_id": 121, "terrain_defense": 3},
    "jadesunairport": {"terrain_name": "Jade Sun Airport", "terrain_id": 122, "terrain_defense": 3},
    "jadesunbase": {"terrain_name": "Jade Sun Base", "terrain_id": 123, "terrain_defense": 3},
    "jadesuncity": {"terrain_name": "Jade Sun City", "terrain_id": 124, "terrain_defense": 3},
    "jadesunhq": {"terrain_name": "Jade Sun HQ", "terrain_id": 125, "terrain_defense": 4},
    "jadesunport": {"terrain_name": "Jade Sun Port", "terrain_id": 126, "terrain_defense": 3},
    "jadesuncomtower": {"terrain_name": "Jade Sun Com Tower", "terrain_id": 127, "terrain_defense": 3},
    "blackholecomtower": {"terrain_name": "Black Hole Com Tower", "terrain_id": 128, "terrain_defense": 3},
    "bluemooncomtower": {"terrain_name": "Blue Moon Com Tower", "terrain_id": 129, "terrain_defense": 3},
    "browndesertcomtower": {"terrain_name": "Brown Desert Com Tower", "terrain_id": 130, "terrain_defense": 3},
    "greenearthcomtower": {"terrain_name": "Green Earth Com Tower", "terrain_id": 131, "terrain_defense": 3},
    "jadesuncomtower": {"terrain_name": "Jade Sun Com Tower", "terrain_id": 132, "terrain_defense": 3},
    "neutralcomtower": {"terrain_name": "Neutral Com Tower", "terrain_id": 133, "terrain_defense": 3},
    "orangestarcomtower": {"terrain_name": "Orange Star Com Tower", "terrain_id": 134, "terrain_defense": 3},
    "redfirecomtower": {"terrain_name": "Red Fire Com Tower", "terrain_id": 135, "terrain_defense": 3},
    "yellowcometcomtower": {"terrain_name": "Yellow Comet Com Tower", "terrain_id": 136, "terrain_defense": 3},
    "greyskycomtower": {"terrain_name": "Grey Sky Com Tower", "terrain_id": 137, "terrain_defense": 3},
    "amberblossomlab": {"terrain_name": "Amber Blossom Lab", "terrain_id": 138, "terrain_defense": 3},
    "blackholelab": {"terrain_name": "Black Hole Lab", "terrain_id": 139, "terrain_defense": 3},
    "bluemoonlab": {"terrain_name": "Blue Moon Lab", "terrain_id": 140, "terrain_defense": 3},
    "browndesertlab": {"terrain_name": "Brown Desert Lab", "terrain_id": 141, "terrain_defense": 3},
    "greenearthlab": {"terrain_name": "Green Earth Lab", "terrain_id": 142, "terrain_defense": 3},
    "greyskylab": {"terrain_name": "Grey Sky Lab", "terrain_id": 143, "terrain_defense": 3},
    "jadesunlab": {"terrain_name": "Jade Sun Lab", "terrain_id": 144, "terrain_defense": 3},
    "neutrallab": {"terrain_name": "Neutral Lab", "terrain_id": 145, "terrain_defense": 3},
    "orangestarlab": {"terrain_name": "Orange Star Lab", "terrain_id": 146, "terrain_defense": 3},
    "redfirelab": {"terrain_name": "Red Fire Lab", "terrain_id": 147, "terrain_defense": 3},
    "yellowcometlab": {"terrain_name": "Yellow Comet Lab", "terrain_id": 148, "terrain_defense": 3},
    "cobalticeairport": {"terrain_name": "Cobalt Ice Airport", "terrain_id": 149, "terrain_defense": 3},
    "cobalticebase": {"terrain_name": "Cobalt Ice Base", "terrain_id": 150, "terrain_defense": 3},
    "cobalticecity": {"terrain_name": "Cobalt Ice City", "terrain_id": 151, "terrain_defense": 3},
    "cobalticecomtower": {"terrain_name": "Cobalt Ice Com Tower", "terrain_id": 152, "terrain_defense": 3},
    "cobalticehq": {"terrain_name": "Cobalt Ice HQ", "terrain_id": 153, "terrain_defense": 4},
    "cobalticelab": {"terrain_name": "Cobalt Ice Lab", "terrain_id": 154, "terrain_defense": 3},
    "cobalticeport": {"terrain_name": "Cobalt Ice Port", "terrain_id": 155, "terrain_defense": 3},
    "pinkcosmosairport": {"terrain_name": "Pink Cosmos Airport", "terrain_id": 156, "terrain_defense": 3},
    "pinkcosmosbase": {"terrain_name": "Pink Cosmos Base", "terrain_id": 157, "terrain_defense": 3},
    "pinkcosmoscity": {"terrain_name": "Pink Cosmos City", "terrain_id": 158, "terrain_defense": 3},
    "pinkcosmoscomtower": {"terrain_name": "Pink Cosmos Com Tower", "terrain_id": 159, "terrain_defense": 3},
    "pinkcosmoshq": {"terrain_name": "Pink Cosmos HQ", "terrain_id": 160, "terrain_defense": 4},
    "pinkcosmoslab": {"terrain_name": "Pink Cosmos Lab", "terrain_id": 161, "terrain_defense": 3},
    "pinkcosmosport": {"terrain_name": "Pink Cosmos Port", "terrain_id": 162, "terrain_defense": 3},
    "tealgalaxyairport": {"terrain_name": "Teal Galaxy Airport", "terrain_id": 163, "terrain_defense": 3},
    "tealgalaxybase": {"terrain_name": "Teal Galaxy Base", "terrain_id": 164, "terrain_defense": 3},
    "tealgalaxycity": {"terrain_name": "Teal Galaxy City", "terrain_id": 165, "terrain_defense": 3},
    "tealgalaxycomtower": {"terrain_name": "Teal Galaxy Com Tower", "terrain_id": 166, "terrain_defense": 3},
    "tealgalaxyhq": {"terrain_name": "Teal Galaxy HQ", "terrain_id": 167, "terrain_defense": 4},
    "tealgalaxylab": {"terrain_name": "Teal Galaxy Lab", "terrain_id": 168, "terrain_defense": 3},
    "tealgalaxyport": {"terrain_name": "Teal Galaxy Port", "terrain_id": 169, "terrain_defense": 3},
    "purplelightningairport": {"terrain_name": "Purple Lightning Airport", "terrain_id": 170, "terrain_defense": 3},
    "purplelightningbase": {"terrain_name": "Purple Lightning Base", "terrain_id": 171, "terrain_defense": 3},
    "purplelightningcity": {"terrain_name": "Purple Lightning City", "terrain_id": 172, "terrain_defense": 3},
    "purplelightningcomtower": {"terrain_name": "Purple Lightning Com Tower", "terrain_id": 173, "terrain_defense": 3},
    "purplelightninghq": {"terrain_name": "Purple Lightning HQ", "terrain_id": 174, "terrain_defense": 4},
    "purplelightninglab": {"terrain_name": "Purple Lightning Lab", "terrain_id": 175, "terrain_defense": 3},
    "purplelightningport": {"terrain_name": "Purple Lightning Port", "terrain_id": 176, "terrain_defense": 3},
    "acidrainairport": {"terrain_name": "Acid Rain Airport", "terrain_id": 181, "terrain_defense": 3},
    "acidrainbase": {"terrain_name": "Acid Rain Base", "terrain_id": 182, "terrain_defense": 3},
    "acidraincity": {"terrain_name": "Acid Rain City", "terrain_id": 183, "terrain_defense": 3},
    "acidraincomtower": {"terrain_name": "Acid Rain Com Tower", "terrain_id": 184, "terrain_defense": 3},
    "acidrainhq": {"terrain_name": "Acid Rain HQ", "terrain_id": 185, "terrain_defense": 4},
    "acidrainlab": {"terrain_name": "Acid Rain Lab", "terrain_id": 186, "terrain_defense": 3},
    "acidrainport": {"terrain_name": "Acid Rain Port", "terrain_id": 187, "terrain_defense": 3},
    "whitenovaairport": {"terrain_name": "White Nova Airport", "terrain_id": 188, "terrain_defense": 3},
    "whitenovabase": {"terrain_name": "White Nova Base", "terrain_id": 189, "terrain_defense": 3},
    "whitenovacity": {"terrain_name": "White Nova City", "terrain_id": 190, "terrain_defense": 3},
    "whitenovacomtower": {"terrain_name": "White Nova Com Tower", "terrain_id": 191, "terrain_defense": 3},
    "whitenovahq": {"terrain_name": "White Nova HQ", "terrain_id": 192, "terrain_defense": 4},
    "whitenovalab": {"terrain_name": "White Nova Lab", "terrain_id": 193, "terrain_defense": 3},
    "whitenovaport": {"terrain_name": "White Nova Port", "terrain_id": 194, "terrain_defense": 3},
    "teleporter": {"terrain_name": "Teleporter", "terrain_id": 195, "terrain_defense": 3},
    "azureasteroidairport": {"terrain_name": "Azure Asteroid Airport", "terrain_id": 196, "terrain_defense": 3},
    "azureasteroidbase": {"terrain_name": "Azure Asteroid Base", "terrain_id": 197, "terrain_defense": 3},
    "azureasteroidcity": {"terrain_name": "Azure Asteroid City", "terrain_id": 198, "terrain_defense": 3},
    "azureasteroidcomtower": {"terrain_name": "Azure Asteroid Com Tower", "terrain_id": 199, "terrain_defense": 3},
    "azureasteroidhq": {"terrain_name": "Azure Asteroid HQ", "terrain_id": 200, "terrain_defense": 4},
    "azureasteroidlab": {"terrain_name": "Azure Asteroid Lab", "terrain_id": 201, "terrain_defense": 3},
    "azureasteroidport": {"terrain_name": "Azure Asteroid Port", "terrain_id": 202, "terrain_defense": 3},
    "noireclipseairport": {"terrain_name": "Noir Eclipse Airport", "terrain_id": 203, "terrain_defense": 3},
    "noireclipsebase": {"terrain_name": "Noir Eclipse Base", "terrain_id": 204, "terrain_defense": 3},
    "noireclipsecity": {"terrain_name": "Noir Eclipse City", "terrain_id": 205, "terrain_defense": 3},
    "noireclipsecomtower": {"terrain_name": "Noir Eclipse Com Tower", "terrain_id": 206, "terrain_defense": 3},
    "noireclipsehq": {"terrain_name": "Noir Eclipse HQ", "terrain_id": 207, "terrain_defense": 4},
    "noireclipselab": {"terrain_name": "Noir Eclipse Lab", "terrain_id": 208, "terrain_defense": 3},
    "noireclipseport": {"terrain_name": "Noir Eclipse Port", "terrain_id": 209, "terrain_defense": 3},
    "silverclawairport": {"terrain_name": "Silver Claw Airport", "terrain_id": 210, "terrain_defense": 3},
    "silverclawbase": {"terrain_name": "Silver Claw Base", "terrain_id": 211, "terrain_defense": 3},
    "silverclawcity": {"terrain_name": "Silver Claw City", "terrain_id": 212, "terrain_defense": 3},
    "silverclawcomtower": {"terrain_name": "Silver Claw Com Tower", "terrain_id": 213, "terrain_defense": 3},
    "silverclawhq": {"terrain_name": "Silver Claw HQ", "terrain_id": 214, "terrain_defense": 4},
    "silverclawlab": {"terrain_name": "Silver Claw Lab", "terrain_id": 215, "terrain_defense": 3},
    "silverclawport": {"terrain_name": "Silver Claw Port", "terrain_id": 216, "terrain_defense": 3}
};
const UNIT_LIST = {
    "infantry": {"units_name":"Infantry","units_id":1,"units_ammo":0,"cost":1000},
    "mech": {"units_name":"Mech","units_id":2,"units_ammo":3,"cost":3000},
    "md.tank": {"units_name":"Md.Tank","units_id":3,"units_ammo":8,"cost":16000},
    "tank": {"units_name":"Tank","units_id":4,"units_ammo":9,"cost":7000},
    "recon": {"units_name":"Recon","units_id":5,"units_ammo":0,"cost":4000},
    "apc": {"units_name":"APC","units_id":6,"units_ammo":0,"cost":5000},
    "artillery": {"units_name":"Artillery","units_id":7,"units_ammo":9,"cost":6000},
    "rocket": {"units_name":"Rocket","units_id":8,"units_ammo":6,"cost":15000},
    "anti-air": {"units_name":"Anti-Air","units_id":9,"units_ammo":9,"cost":8000},
    "missile": {"units_name":"Missile","units_id":10,"units_ammo":6,"cost":12000},
    "fighter": {"units_name":"Fighter","units_id":11,"units_ammo":9,"cost":20000},
    "bomber": {"units_name":"Bomber","units_id":12,"units_ammo":9,"cost":22000},
    "b-copter": {"units_name":"B-Copter","units_id":13,"units_ammo":6,"cost":9000},
    "t-copter": {"units_name":"T-Copter","units_id":14,"units_ammo":0,"cost":5000},
    "battleship": {"units_name":"Battleship","units_id":15,"units_ammo":9,"cost":28000},
    "cruiser": {"units_name":"Cruiser","units_id":16,"units_ammo":9,"cost":16000},
    "lander": {"units_name":"Lander","units_id":17,"units_ammo":0,"cost":12000},
    "sub": {"units_name":"Sub","units_id":18,"units_ammo":6,"cost":20000},
    "neotank": {"units_name":"Neotank","units_id":46,"units_ammo":9,"cost":22000},
    "piperunner": {"units_name":"Piperunner","units_id":960900,"units_ammo":9,"cost":20000},
    "blackbomb": {"units_name":"BlackBomb","units_id":968731,"units_ammo":0,"cost":25000},
    "megatank": {"units_name":"MegaTank","units_id":1141438,"units_ammo":3,"cost":28000},
    "blackboat": {"units_name":"BlackBoat","units_id":28,"units_ammo":0,"cost":7500},
    "stealth": {"units_name":"Stealth","units_id":30,"units_ammo":6,"cost":24000},
    "carrier": {"units_name":"Carrier","units_id":29,"units_ammo":9,"cost":30000}
};
const DEFAULT_ATTACKER = {
    "cities": 0,
    "co": { co_name: "Andy", co_id: 1, page: 0, src: "terrain/aw2/dsandy.png?v=1" },
    "country": {"code": "os", "name": "orangestar"},
    "funds": 0,
    "hp": 100,
    "power": "N",
    "terrain": {"terrain_name": "Plain", "terrain_id": 1, "terrain_defense": 1},
    "towers": 0,
    "unit": {"units_ammo": 0, "units_name": "Infantry", "units_id": 1}
};
const DEFAULT_DEFENDER = {
    "cities": 0,
    "co": { co_name: "Andy", co_id: 1, page: 0, src: "terrain/aw2/dsandy.png?v=1" },
    "country": {"code": "bm", "name": "bluemoon"},
    "funds": 0,
    "hp": 100,
    "power": "N",
    "terrain": {"terrain_name": "Plain", "terrain_id": 1, "terrain_defense": 1},
    "towers": 0,
    "unit": {"units_ammo": 0, "units_name": "Infantry", "units_id": 1}
};

/////////////////////////////////////////////////////
// CalcNode                                        // 
/////////////////////////////////////////////////////
class CalcNode {
    constructor(attacker, defender, id, builtinCalc, safeModeOn, luckModeOn, lookupModeOn) {
        this.safeModeOn = safeModeOn;
        this.luckModeOn = luckModeOn;
        this.lookupModeOn = lookupModeOn;

        this.attacker = attacker;
        this.defender = defender;
        this.children = [];
        this.isFocused = true;
        this.x = 1;
        this.y = 1;
        this.width = 0;
        this.height = 0;
        this.parent = null; //set by add funct
        this.id = id;
        this.depth = 0; // set by add funct
        this.builtinCalc = builtinCalc;

        this.attackerNoAmmoToggled = false;
        this.defenderNoAmmoToggled = false;
        this.attackerAmmo = this.attacker.unit.units_ammo;
        this.defenderAmmo = this.defender.unit.units_ammo;
        this.attackerDisplayHP = attacker.hp;
        this.defenderDisplayHP = defender.hp;
        this.defenderMaxHP = 100;
        this.defenderMaxCities = 99;
        this.defenderMaxTowers = 99;
        this.defenderMaxFunds = 999999999;
        this.isValid = true;
        this.selectingAttacker = false;
        this.selectingDefender = false;

        this.lookupValue = 0;
        this.lookupProbability = 0;
        this.luckValue = 0;
        this.luckDamage = 0;
        this.luckFunds = 0;
        this.luckProbability = 0;

        this.updateCalcResults();
    }

    // cascading mode update
    updateModes(safeModeOn, luckModeOn, lookupModeOn) {
        this.safeModeOn = safeModeOn;
        this.luckModeOn = luckModeOn;
        this.lookupModeOn = lookupModeOn;
        if (luckModeOn) {
            this.updateLuckSlider(this.luckValue);
        } else if (lookupModeOn) {
            this.updateLookupSlider(this.lookupValue);
        } else {
            this.updateCalcResults();
        }
        for (const child of this.children) {
            child.updateModes(safeModeOn, luckModeOn, lookupModeOn);
        }
    }

    // get probability of getting >= luck roll (approximation)
    calcLuckRollProbability(unit, luck) {
        let key = '';
        const name = unit.co.co_name;
        if (["Nell", "Flak", "Jugger"].includes(name)) {
            key = name + '_' + ((unit.power === 'Y') ? "COP" : (unit.power === 'S') ? "SCOP" : "D2D");
        } else if (name === "Sonja") {
            key = "Sonja";
        } else if (name === "DS Sonja") {
            key = "DS Sonja";
        } else if (name === "Rachel" && unit.power === 'Y') {
            key = name + "_COP";
        } else {
            key = "Normal";
        }
        
        const data = LUCK_DATA[key];
        let probability = 0;
        for (const f of data) {
            if (luck >= f.lower && luck <= f.upper) {
                probability = f.a * luck ** 2 + f.b * luck + f.c;
                break;
            }
        }
        return probability;
    }

    // returns true if:
    // defender is sonja and SCOP active
    // defender could attack attacker
    doCounterBreakSwap() {
        const attacker_ammo = this.attacker.unit.units_ammo;
        const defender_ammo = this.defender.unit.units_ammo;
        this.attacker.unit.units_ammo = (this.attackerNoAmmoToggled) ? 0 : 1;
        this.defender.unit.units_ammo = (this.defenderNoAmmoToggled) ? 0 : 1;
        const swap = (this.defender.power === 'S') && (['Sonja', 'DS Sonja'].includes(this.defender.co.co_name)) && (this.builtinCalc.canCounter(this.attacker, this.defender));
        this.attacker.unit.units_ammo = attacker_ammo;
        this.defender.unit.units_ammo = defender_ammo;
        return swap;
    }

    // load node from data
    load(data) {
        if (data) {
            this.safeModeOn = data.safeModeOn;
            this.luckModeOn = data.luckModeOn;
            this.lookupModeOn = data.lookupModeOn;
            this.attacker = data.attacker;
            this.defender = data.defender;
            this.attackerAmmo = data.attackerAmmo;
            this.attackerDisplayHP = data.attackerDisplayHP;
            this.attackerNoAmmoToggled = data.attackerNoAmmoToggled;
            this.defenderAmmo = data.defenderAmmo;
            this.defenderDisplayHP = data.defenderDisplayHP;
            this.defenderMaxCities = data.defenderMaxCities;
            this.defenderMaxHP = data.defenderMaxHP;
            this.defenderMaxTowers = data.defenderMaxTowers;
            this.defenderMaxFunds = data.defenderMaxFunds;
            this.defenderNoAmmoToggled = data.defenderNoAmmoToggled;
            this.depth = data.depth;
            this.height = data.height;
            this.id = data.id;
            this.isFocused = data.isFocused;
            this.isValid = data.isValid;
            this.width = data.width;
            this.y = data.y;
            this.x = data.x;
            this.luckValue = data.luckValue;
            this.lookupValue = data.lookupValue;
            this.luckDamage = data.luckDamage;
            this.luckFunds = data.luckFunds;
            this.luckProbability = data.luckProbability;

            for (const child of data.children) {
                const next = this.genNextNode(child.id)
                next.load(child);
                this.add(next);
            }
        }
    }

    // dump data
    dump() {
        const data = {};
        data.attacker = this.attacker;
        data.defender = this.defender;

        const children = [];
        for (const child of this.children) {
            children.push(child.dump());
        }
        data.children = children;

        data.isFocused = this.isFocused;
        data.x = this.x;
        data.y = this.y;
        data.width = this.width;
        data.height = this.height;
        data.id = this.id;
        data.depth = this.depth;
        data.isValid = this.isValid;
        data.luckValue = this.luckValue;
        data.lookupValue = this.lookupValue;
        data.luckDamage = this.luckDamage;
        data.luckFunds = this.luckFunds;
        data.luckProbability = this.luckProbability;

        data.attackerNoAmmoToggled = this.attackerNoAmmoToggled;
        data.defenderNoAmmoToggled = this.defenderNoAmmoToggled;
        data.attackerAmmo = this.attackerAmmo;
        data.defenderAmmo = this.defenderAmmo;
        data.attackerDisplayHP = this.attackerDisplayHP;
        data.defenderDisplayHP = this.defenderDisplayHP;
        data.defenderMaxHP = this.defenderMaxHP;
        data.defenderMaxCities = this.defenderMaxCities;
        data.defenderMaxTowers = this.defenderMaxTowers;
        this.defenderMaxFunds = data.defenderMaxFunds;

        data.safeModeOn = this.safeModeOn;
        data.luckModeOn = this.luckModeOn;
        data.lookupModeOn = this.lookupModeOn;

        return data;
    }
    
    //return offset based on index
    getOffsetY() {
        let index = 0;
        let result = 0;
        if (this.parent !== null) {
            for (let i = 0; i < this.parent.children.length; i++) {
                if (this.id === this.parent.children[i].id) {
                    index = i;
                    break;
                }
            }
            result = index * OFFSET + this.parent.getOffsetY();
        }
        return result;
    }

    //return offset based on depth
    getOffsetX() {
        return this.depth * OFFSET;
    }

    //return max depth
    getMaxDepth() {
        let max = this.depth;
        this.children.forEach(child => {
            max = Math.max(max, child.getMaxDepth());
        });
        return max;
    }

    setFocus(focus) {
        this.isFocused = focus;
        if (this.parent !== null) {
            this.parent.setFocus(focus);
        }
    }

    removeFocus() {
        this.isFocused = false;
        this.children.forEach(child => {
            child.removeFocus();
        });
    }

    getRoot() {
        if (this.parent === null) {
            return this;
        } else {
            return this.parent.getRoot();
        }
    }

    add(child) {
        child.parent = this;
        child.depth = this.depth + 1;
        child.index = this.children.length;
        // this.getRoot().removeFocus();
        child.setFocus(true);
        this.children.push(child);
    }

    size() {
        this.width = SIZE_X;
        this.height = (this.children.length-1)*OFFSET;
        this.children.forEach(child => {
            child.size();
            this.height += child.height;
        });
        if (this.isFocused === true) {
            this.height = (this.height < SIZE_Y_FOCUSED) ? SIZE_Y_FOCUSED : this.height;
        } else {
            this.height = (this.height < SIZE_Y) ? SIZE_Y : this.height;
        }
    }

    adjust(x, y) {
        this.x = x;
        this.y = y;
        let childX = x + this.width;
        let childY = y;
        this.children.forEach(child => {
            child.adjust(childX, childY);
            childY += child.height;
        });
    }

    orient(x, y) {
        if (this.parent !== null) {
            this.parent.orient(x, y);
        } else {
            this.size();
            this.adjust(x, y);
        }
    }

    getNodePolygon() {
        let poly = "";
        // top left
        let p = [1, 1];
        poly += p[0] + "," + p[1] + " ";
        // top right
        p = [this.width, 1];
        poly += p[0] + "," + p[1] + " ";
        let offset = 0;
        this.children.forEach(child => {
            offset = child.index*OFFSET;
            // top left child
            p = [child.x - this.x, child.y - this.y + offset+1];
            poly += p[0] + "," + p[1] + " ";
            // indent center
            p = [child.x - this.x + INDENT, child.y - this.y + INDENT + offset+1];
            poly += p[0] + "," + p[1] + " ";
            // indent bottom
            p = [child.x - this.x, child.y - this.y + 2 * INDENT + offset+1];
            poly += p[0] + "," + p[1] + " ";
        });
        // bottom right
        p = [this.width, this.height];
        poly += p[0] + "," + p[1] + " ";
        // bottom left
        p = [1, this.height];
        poly += p[0] + "," + p[1] + " ";
        if (this.depth !== 0) {
            // indent bottom
            p = [1, (2 * INDENT)+1];
            poly += p[0] + "," + p[1] + " ";
            // indent center
            p = [INDENT+1, INDENT+1];
            poly += p[0] + "," + p[1];
        }

        return poly;
    }

    getAttackerPolygon() {
        let poly = "";
        let p = [];
        if (this.parent === null) {
            // top left
            p = [2, 2];
            poly += p[0] + "," + p[1] + " ";
        } else {
            // top left
            p = [3, 2];
            poly += p[0] + "," + p[1] + " ";
        }

        // top right
        p = [this.width/2, 2];
        poly += p[0] + "," + p[1] + " ";
        // bottom right
        p = [this.width/2, INDENT*2];
        poly += p[0] + "," + p[1] + " ";
        if (this.parent === null) {
            // bottom left
            p = [2, INDENT*2];
            poly += p[0] + "," + p[1] + " ";
        } else {
            // bottom left
            p = [3, INDENT*2];
            poly += p[0] + "," + p[1] + " ";
        }

        if (this.depth !== 0) {
            // indent center
            p = [INDENT+2, INDENT+1];
            poly += p[0] + "," + p[1];
        }
        return poly;
    }

    getDefenderPolygon() {
        let poly = "";
        // top left
        let p = [this.width/2+1, 2];
        poly += p[0] + "," + p[1] + " ";
        if (this.children.length === 0) {
            // top right
            p = [this.width-1, 2];
            poly += p[0] + "," + p[1] + " ";
        } else {
            // top right
            p = [this.width, 2];
            poly += p[0] + "," + p[1] + " ";
        }
        if (this.children.length !== 0) {
            // indent center
            p = [this.width + INDENT-1, INDENT+1];
            poly += p[0] + "," + p[1] + " ";
        } 
        if (this.children.length === 0) {
            // bottom right
            p = [this.width-1, INDENT*2];
            poly += p[0] + "," + p[1] + " ";
        } else {
            // bottom right
            p = [this.width, INDENT*2];
            poly += p[0] + "," + p[1] + " ";
        }
        // bottom left
        p = [this.width/2+1, INDENT*2];
        poly += p[0] + "," + p[1] + " ";
        return poly;
    }
   
    generateHTML() {
        const variableStyle = (!this.isValid) ? 'calc-plus-invalid' : (this.isFocused) ? 'calc-plus-focused' : 'calc-plus-unfocused'; 
        let attackerCountry = '';
        if (this.attacker['terrain']['terrain_name'].includes('?')) {
            attackerCountry = this.attacker['country']['name'].toLowerCase();
        }
        let defenderCountry = '';
        if (this.defender['terrain']['terrain_name'].includes('?')) {
            defenderCountry = this.defender['country']['name'].toLowerCase();
        }
        const atRoot = this.id === this.getRoot().id;
        const defenderNoSecondary = [1, 5, 6, 14, 17, 28, 968731].includes(this.defender.unit.units_id); //inf, recon, apc, bboat, lander, tcopter, bbomb
        const defenderHP = this.builtinCalc.getDisplayHP(this.defender);
        const attackerNoSecondary = [1, 5, 6, 14, 17, 28, 968731].includes(this.attacker.unit.units_id); //inf, recon, apc, bboat, lander, tcopter, bbomb
        const attackerHP = this.builtinCalc.getDisplayHP(this.attacker);
        return `
        <svg class="calc-plus-node" data-id="${this.id}" style="width: ${this.children === null ? this.width : this.width + INDENT}px; height: ${this.height}px; left: ${this.x + this.getOffsetX()}px; top: ${this.y + this.getOffsetY()}px;">
            <polygon points="${this.getNodePolygon()}" class="calc-plus-poly ${variableStyle}"></polygon>
            <polygon points="${this.getAttackerPolygon()}" class="calc-plus-node-header-poly ${variableStyle}"></polygon>
            <polygon points="${this.getDefenderPolygon()}" class="calc-plus-node-header-poly ${variableStyle}"></polygon>
            <foreignObject position="relative" x="0" y="0" width="${this.width}" height="${this.height}">
                <div class="calc-plus-node-content">
                    ${this.generateHeaderHTML(variableStyle, atRoot)}
                    <div class="calc-plus-main-display"> 
                        ${this.generateDisplayHTML(variableStyle, atRoot, attackerHP, attackerCountry, attackerNoSecondary, defenderHP, defenderCountry, defenderNoSecondary)}
                    </div>
                    ${this.generateResultsHTML()}
                </div>
                ${this.generateOptionsHTML(variableStyle)}
            </foreignObject>
        </svg>
        `;
    }

    generateOptionsHTML(variableStyle) {
        return `
        <div class="calc-plus-node-ctrls">
            ${'<div class="calc-plus-ctrls calc-plus-ctrls-del ' + variableStyle +'" title="Delete"><img src="' + browser.runtime.getURL('/images/delete_icon.png') + '"></div>'}
            ${(this.defenderDisplayHP - this.calcResults['attackDamageMin'] > 0) ? '<div class="calc-plus-ctrls calc-plus-ctrls-add ' + variableStyle + '" title="Add Attack"><img src="' + browser.runtime.getURL('/images/add_icon.png') + '"></div>' : ''}
        </div>
        `;
    }

    generateAttackerDamageHTML() {
        const colorNum = n => `<span style="color:${n < 0 ? 'red' : 'inherit'}">${n}%</span>`;
        let attackerDamageHtml = '';
        if (this.isFocused) {
            if (this.luckModeOn) {
                const sliderMin = -this.builtinCalc.lookupGlobal(this.attacker, "bad_luck");
                const sliderMax = this.builtinCalc.lookupGlobal(this.attacker, "good_luck");
                attackerDamageHtml = `
                <div class="attacker-damage">
                    <div class="calc-plus-slider-display">
                        ${sliderMin}
                        <input type="range" class="calc-plus-luck-slider" min="${sliderMin}" max="${sliderMax}" value="${this.luckValue}">
                        ${sliderMax}
                    </div>
                    <span>
                        <img src="${browser.runtime.getURL('/images/luck_icon.png')}">
                        <span class="calc-plus-slider-value"> <b>≥</b> ${this.luckValue} (${(Math.trunc(this.luckProbability * 100) / 100).toFixed(2)}%)</span>
                    </span>
                    <span>
                        <img src="terrain/fire.gif" class="fire">
                        <span class="calc-plus-slider-damage">${this.luckDamage}%</span>
                    </span>
                    <span>
                        <img src="terrain/coin.gif" class="gold-coin">
                        <span class="calc-plus-slider-funds">${this.luckFunds}</span>
                    </span>
                </div>
                `
            } else {
                attackerDamageHtml = `
                <div class="attacker-damage">
                    <img src="terrain/fire.gif" class="fire"> 
                    <span>${this.calcResults['attackDamageMin'] === this.calcResults['attackDamageMax'] ? colorNum(this.calcResults['attackDamageMax']) : colorNum(this.calcResults['attackDamageMin']) + ' - ' + this.calcResults['attackDamageMax'] + '%'}</span> 
                    <img src="terrain/coin.gif" class="gold-coin"> 
                    <span class="funds-damage-display">${this.calcResults['attackFundsMin'] === this.calcResults['attackFundsMax'] ? this.calcResults['attackFundsMin'] : this.calcResults['attackFundsMin'] + ' - ' + this.calcResults['attackFundsMax']}</span>
                </div> 
                `;
            }
        } else {
            attackerDamageHtml = `
                <div class="attacker-damage">
                    <span>${this.calcResults['attackDamageMin'] === this.calcResults['attackDamageMax'] ? colorNum(this.calcResults['attackDamageMax']) : colorNum(this.calcResults['attackDamageMin']) + ' - ' + this.calcResults['attackDamageMax'] + '%'}</span>
                </div> 
                `;
        }

        return attackerDamageHtml;
    }

    generateDefenderDamageHTML() {
        const colorNum = n => `<span style="color:${n < 0 ? 'red' : 'inherit'}">${n}%</span>`;
        let minHP;
        let maxHP;
        if (this.doCounterBreakSwap()) {
            // counter break
            minHP = Math.max(0, Math.ceil((this.attackerDisplayHP - this.calcResults['attackDamageMax'])/10.0))
            maxHP = Math.max(0, Math.ceil((this.attackerDisplayHP - Math.max(0, this.calcResults['attackDamageMin']))/10.0))
        } else {
            // normal
            minHP = Math.max(0, Math.ceil((this.defenderDisplayHP - this.calcResults['attackDamageMax'])/10.0))
            maxHP = Math.max(0, Math.ceil((this.defenderDisplayHP - Math.max(0, this.calcResults['attackDamageMin']))/10.0))
        }
        let defenderDamageHtml = '';
        if (this.isFocused) {
            if (this.lookupModeOn && this.children.length === 0) {
                const sliderMin = 0;
                const sliderMax = this.defender.hp;
                defenderDamageHtml = `
                <div class="defender-damage">
                    <div class="calc-plus-slider-display">
                        ${sliderMin}
                        <input type="range" class="calc-plus-lookup-slider" min="${sliderMin}" max="${sliderMax}" value="${this.lookupValue}">
                        ${sliderMax}
                    </div>
                    <span class="hp-options">
                        <img src="terrain/hp.gif" title="Defender HP after all attacks are completed.">
                        <span class="calc-plus-lookup-value"> <b>≤</b> ${this.lookupValue}</span>
                    </span>
                    <span>
                        <img src="${browser.runtime.getURL('/images/luck_icon.png')}">
                        <span class="calc-plus-lookup-probability"> ${(Math.trunc(this.lookupProbability * 100) / 100).toFixed(2)}%</span>
                    </span>
                </div>
                `;
            } else {
                defenderDamageHtml = `
                <div class="defender-damage">
                    <img src="terrain/fire.gif" class="fire">
                    <span><span class="bold">@${minHP}HP: </span>${this.calcResults['minCounterDamageMin'] === this.calcResults['minCounterDamageMax'] ? 
                    colorNum(this.calcResults['minCounterDamageMin']) : colorNum(this.calcResults['minCounterDamageMin']) + ' - ' + this.calcResults['minCounterDamageMax'] + '%'}</span>
                    ${ (minHP === maxHP) ? '' : '<span><span class="bold">@' + maxHP + 'HP: </span>' + ((this.calcResults['maxCounterDamageMin'] === this.calcResults['maxCounterDamageMax']) ? 
                        colorNum(this.calcResults['maxCounterDamageMin']) : colorNum(this.calcResults['maxCounterDamageMin']) + ' - ' + this.calcResults['maxCounterDamageMax'] + '%') + '</span>'}
                    <img src="terrain/coin.gif" class="gold-coin">
                    <span class="funds-damage-display">${this.calcResults['minCounterFundsMin'] === this.calcResults['maxCounterFundsMax'] ? this.calcResults['minCounterFundsMin'] : this.calcResults['minCounterFundsMin'] + ' - ' + this.calcResults['maxCounterFundsMax']}</span>
                </div>
                `;
            }
        } else {
            defenderDamageHtml = `
            <div class="defender-damage">
                <span><span class="bold">@${minHP}HP: </span>${this.calcResults['minCounterDamageMin'] === this.calcResults['minCounterDamageMax'] ? 
                colorNum(this.calcResults['minCounterDamageMin']) : colorNum(this.calcResults['minCounterDamageMin']) + ' - ' + this.calcResults['minCounterDamageMax'] + '%'}</span>
                ${ (minHP === maxHP) ? '' : '<span><span class="bold">@' + maxHP + 'HP: </span>' + ((this.calcResults['maxCounterDamageMin'] === this.calcResults['maxCounterDamageMax']) ? 
                    colorNum(this.calcResults['maxCounterDamageMin']) : colorNum(this.calcResults['maxCounterDamageMin']) + ' - ' + this.calcResults['maxCounterDamageMax'] + '%') + '</span>'}
            </div>
            `;
        }
        return defenderDamageHtml;
    }

    generateResultsHTML() {
        const attackerDamageHtml = this.generateAttackerDamageHTML();
        const defenderDamageHtml = this.generateDefenderDamageHTML();
        // check if counter break, swap attacker / defender
        return `
        <div class="calc-plus-results">
            <div class="calculator-damage">
                ${this.doCounterBreakSwap() ? defenderDamageHtml + attackerDamageHtml : attackerDamageHtml + defenderDamageHtml}
            </div>
        </div>
        `;
    }

    generateAttackerHTML(atRoot, attackerHP, attackerCountry, attackerNoSecondary) {
        let stars = this.attacker.terrain.terrain_defense;
        if (this.attacker.co.co_name === 'AW1 Drake' && [15, 16, 17, 18, 28, 29].includes(this.attacker.unit.units_id)) {
            stars += 2;
        }
        if (this.defender.co.co_name === 'DS Sonja') {
            stars = Math.max(0, stars - this.builtinCalc.lookupGlobal(this.defender, 'terrain_star_penalty'));
        }
        if (this.attacker.co.co_name === 'Lash' && this.attacker.power === 'S') {
            stars *= 2;
        }
        return `
            <div class="calculator-attack" style="justify-content: flex-start; align-content: flex-start; width: ${this.width/2-3}px;">
                <div class="co-options" id="calc-plus-options">
                    <div class="co option">
                        <div class="selected-co ${this.safeModeOn && !atRoot ? 'calc-plus-locked' : ''}">
                            <img src="${CO_LIST[this.attacker.co.co_name.toLowerCase().replace(' ', '')].src}" class="border co_portrait">
                        </div>
                    </div>
                </div>
                <div class="unit-options" id="calc-plus-options">
                    <div class="unit option">
                        <div class="selected-unit border">
                            <img src="terrain/ani/${this.attacker['country']['code']}${this.attacker['unit']['units_name'].toLowerCase()}.gif">
                            ${(attackerHP > 9) ? '' : '<img src="terrain/aw2/' + attackerHP + '.gif" class="hp-display">'}
                        </div>
                    </div>
                    <div class="hp-options" id="calc-plus-options">
                        <img src="terrain/hp.gif" title="True HP value from 1-100. Atk and Def modifiers are calculated using the Display HP of the unit.\nThe damage a unit takes is subtracted from the True HP.">
                        <input type="number" max="100" min="1" style="width: 40px;" value="${this.attackerDisplayHP}" class="text-input hp-input">
                    </div>
                </div>
                <div class="terrain-options" id="calc-plus-options">
                    <div class="terrain option">
                        <img src="terrain/aw2/${attackerCountry+this.attacker['terrain']['terrain_name'].toLowerCase().replaceAll(' ', '').replaceAll('?', '')}.gif" class="selected-terrain">
                        <div class="terrain-stars">
                            <img src="terrain/terrainstar.gif">
                            <p>${stars}</p>
                        </div>
                    </div>
                </div> 
                <div>
                    <div class="power-options ${this.safeModeOn && !atRoot && this.parent.attacker['power'] !== 'N' ? 'calc-plus-locked' : ''}" id="calc-plus-options" style="flex-direction: column; width: 57px">
                        <div class="option" style="margin: 0px 0px;">
                            ${CO_DATA[this.attacker.co.co_name.toLowerCase().replace(' ', '')].Global.COP ? `
                                <img src="terrain/aw2/redstar.gif" ${this.attacker.power === 'Y' ? 'id="calc-plus-blue-border"' : ''} class="toggle-cop">
                            ` : ''}
                            ${CO_DATA[this.attacker.co.co_name.toLowerCase().replace(' ', '')].Global.SCOP ? `
                                <img src="terrain/aw2/bluestar.gif" ${this.attacker.power === 'S' ? 'id="calc-plus-blue-border"' : ''} class="toggle-scop">
                            ` : ''}
                        </div>
                    </div> 
                    <div class="ammo-options" id="calc-plus-options" style="flex-direction: column; width: 57px">
                        <div class="option" style="margin: 0px 0px;">
                            ${this.attacker.co.co_name === "DS Olaf" ? `
                                <img class="snow-button ${(this.safeModeOn && 
                                                            (!atRoot && (this.parent.attacker.weather || this.parent.defender.weather) || 
                                                            ((this.attacker.co.co_name === "DS Olaf" && this.attacker.power !== 'N') ||
                                                            (this.defender.co.co_name === "DS Olaf" && this.defender.power !== 'N'))
                                                        )) ?
                                'calc-plus-locked' : ''}" src="${browser.runtime.getURL('/images/snow_button.png')}" ${this.attacker.weather === 'ds_snow' ? 'id="calc-plus-blue-border"' : ''}>
                            ` : ''}
                            ${!attackerNoSecondary ? `
                                <span class="red-border-strikethru ${this.attacker.co.co_name === "DS Olaf" ? 'calc-plus-strikethrough' : ''}" ${this.attackerNoAmmoToggled ? '' : 'style="display: none;"'}></span>
                                <img src="terrain/ammo_button.gif" class="${this.attackerNoAmmoToggled ? 'red-border' : ''}">
                            ` : ''}
                        </div>
                    </div>
                </div>
                <div class="misc-options" id="calc-plus-options" style="width: 98px;">
                    <div class="city-options" id="calc-plus-city-options">
                        <img src="terrain/capt.gif"> 
                        <input type="number" max="99" min="0" style="width: 33px;" value="${this.attacker['cities']}" class="text-input city-input">
                    </div> 
                    <div class="tower-options" id="calc-plus-tower-options">
                        <img src="terrain/aw2/commtowericon.gif"> 
                        <input type="number" max="99" min="0" style="width: 30px;" value="${this.attacker['towers']}" class="text-input tower-input">
                    </div> 
                    <div class="fund-options" id="calc-plus-fund-options">
                        <img src="terrain/coin.gif" class="coin"> 
                        <input type="number" min="0" step="1000" value="${this.attacker['funds']}" class="text-input funds-input">
                    </div>
                </div>
            </div>
        `;
    }

    generateDefenderHTML(atRoot, defenderHP, defenderCountry, defenderNoSecondary) {
        let stars = this.defender.terrain.terrain_defense;
        if (this.defender.co.co_name === 'AW1 Drake' && [15, 16, 17, 18, 28, 29].includes(this.defender.unit.units_id)) {
            stars += 2;
        }
        if (this.attacker.co.co_name === 'DS Sonja') {
            stars = Math.max(0, stars - this.builtinCalc.lookupGlobal(this.attacker, 'terrain_star_penalty'));
        }
        if (this.defender.co.co_name === 'Lash' && this.defender.power === 'S') {
            stars *= 2;
        }
        return `
            <div class="calculator-defend" style="justify-content: flex-start; align-content: flex-start; width: ${this.width/2-3}px;">
                <div class="co-options" id="calc-plus-options">
                    <div class="co option">
                        <div class="selected-co ${this.safeModeOn && !atRoot ? 'calc-plus-locked' : ''}">
                            <img src="${CO_LIST[this.defender.co.co_name.toLowerCase().replace(' ', '')].src}" class="border co_portrait">
                        </div>
                    </div>
                </div>
                <div class="unit-options" id="calc-plus-options">
                    <div class="unit option">
                        <div class="selected-unit border ${this.safeModeOn && !atRoot ? 'calc-plus-locked' : ''}">
                            <img src="terrain/ani/${this.defender['country']['code']}${this.defender['unit']['units_name'].toLowerCase()}.gif">
                            ${(defenderHP > 9) ? '' : '<img src="terrain/aw2/' + defenderHP + '.gif" class="hp-display">'}
                        </div>
                    </div>
                    <div class="hp-options" id="calc-plus-options">
                        <img src="terrain/hp.gif" title="True HP value from 1-100. Atk and Def modifiers are calculated using the Display HP of the unit.\nThe damage a unit takes is subtracted from the True HP.">
                        <input type="number" max="${this.defenderMaxHP}" min="1" style="width: 40px;" value="${this.defenderDisplayHP}" class="text-input hp-input ${this.lookupModeOn && !atRoot ? 'calc-plus-locked' : ''}">
                    </div>
                </div>
                <div class="terrain-options" id="calc-plus-options">
                    <div class="terrain option ${this.safeModeOn && !atRoot ? 'calc-plus-locked' : ''}">
                        <img src="terrain/aw2/${defenderCountry+this.defender['terrain']['terrain_name'].toLowerCase().replaceAll(' ', '').replaceAll('?', '')}.gif" class="selected-terrain">
                        <div class="terrain-stars">
                            <img src="terrain/terrainstar.gif">
                            <p>${stars}</p>
                        </div>
                    </div>
                </div> 
                <div>
                    <div class="power-options ${this.safeModeOn && !atRoot ? 'calc-plus-locked' : ''}" id="calc-plus-options" style="flex-direction: column; width: 57px">
                        <div class="option" style="margin: 0px 0px;">
                            ${CO_DATA[this.defender.co.co_name.toLowerCase().replace(' ', '')].Global.COP ? `
                                <img src="terrain/aw2/redstar.gif" ${this.defender.power === 'Y' ? 'id="calc-plus-blue-border"' : ''} class="toggle-cop">
                            ` : ''}
                            ${CO_DATA[this.defender.co.co_name.toLowerCase().replace(' ', '')].Global.SCOP ? `
                                <img src="terrain/aw2/bluestar.gif" ${this.defender.power === 'S' ? 'id="calc-plus-blue-border"' : ''} class="toggle-scop">
                            ` : ''}
                        </div>
                    </div> 
                    <div class="ammo-options" id="calc-plus-options" style="flex-direction: column; width: 57px">
                        <div class="option" style="margin: 0px 0px;">
                            ${this.defender.co.co_name === "DS Olaf" ? `
                                <img class="snow-button ${(this.safeModeOn && 
                                                            (!atRoot && (this.parent.attacker.weather || this.parent.defender.weather) || 
                                                            ((this.attacker.co.co_name === "DS Olaf" && this.attacker.power !== 'N') ||
                                                            (this.defender.co.co_name === "DS Olaf" && this.defender.power !== 'N'))
                                                        )) ?
                                'calc-plus-locked' : ''}" src="${browser.runtime.getURL('/images/snow_button.png')}" ${this.attacker.weather === 'ds_snow' ? 'id="calc-plus-blue-border"' : ''}>
                            ` : ''}
                            ${!defenderNoSecondary ? `
                                <span class="red-border-strikethru ${this.defender.co.co_name === "DS Olaf" ? 'calc-plus-strikethrough' : ''}" ${this.defenderNoAmmoToggled ? '' : 'style="display: none;"'}></span>
                                <img src="terrain/ammo_button.gif" class="${this.defenderNoAmmoToggled ? 'red-border' : ''}">
                            ` : ''}
                        </div>
                    </div>
                </div>
                <div class="misc-options" id="calc-plus-options" style="width: 98px;">
                    <div class="city-options" id="calc-plus-city-options">
                        <img src="terrain/capt.gif"> 
                        <input type="number" max="${this.defenderMaxCities}" min="0" style="width: 33px;" value="${this.defender['cities']}" class="text-input city-input">
                    </div> 
                    <div class="tower-options" id="calc-plus-tower-options">
                        <img src="terrain/aw2/commtowericon.gif"> 
                        <input type="number" max="${this.defenderMaxTowers}" min="0" style="width: 30px;" value="${this.defender['towers']}" class="text-input tower-input">
                    </div> 
                    <div class="fund-options" id="calc-plus-fund-options">
                        <img src="terrain/coin.gif" class="coin"> 
                        <input type="number" max="${this.defenderMaxFunds}" min="0" step="1000" value="${this.defender['funds']}" class="text-input funds-input">
                    </div>
                </div>
            </div>
        `;
    }

    generateDisplayHTML(variableStyle, atRoot, attackerHP, attackerCountry, attackerNoSecondary, defenderHP, defenderCountry, defenderNoSecondary) {
        let displayHtml = '';
        if (this.isFocused) {
            displayHtml = `
            ${this.generateAttackerHTML(atRoot, attackerHP, attackerCountry, attackerNoSecondary)}
            ${this.generateDefenderHTML(atRoot, defenderHP, defenderCountry, defenderNoSecondary)}
            `;
        } else {
            displayHtml = `
                <div class="calc-plus-summary-display">
                    <div class="calc-plus-summary-attack ${variableStyle}">
                        <div class="calc-plus-summary-info">
                            <span>
                                <img src="terrain/aw2/commtowericon.gif">
                                ${this.attacker.towers}
                            </span>
                            <span>
                                <img src="terrain/capt.gif">
                                ${this.attacker.cities}
                            </span>
                            <span>
                                <img src="terrain/coin.gif" class="coin">
                                ${this.attacker.funds}
                            </span>
                        </div>
                        <div class="calc-plus-summary-image ${variableStyle}">
                            <img src="${CO_LIST[this.attacker.co.co_name.toLowerCase().replace(' ', '')].src}" style="width: 34px">
                        </div>
                        <div class="calc-plus-summary-image ${variableStyle}" ${this.attacker.power === 'N' ? 'style="display: none;"' : 'style="border: none;"'}>
                            ${this.attacker.power === 'Y' ? '<img src="terrain/aw2/redstar.gif" style="width: 23px">' : 
                            (this.attacker.power === 'S' ? '<img src="terrain/aw2/bluestar.gif" style="width: 23px">' : '')}
                        </div>
                        <div class="calc-plus-summary-image ${variableStyle}">
                            <img src="terrain/aw2/${attackerCountry+this.attacker['terrain']['terrain_name'].toLowerCase().replaceAll(' ', '').replaceAll('?', '')}.gif" style="z-index: 0; width: 24px">
                            <img src="terrain/ani/${this.attacker['country']['code']}${this.attacker['unit']['units_name'].toLowerCase()}.gif" style="z-index: 1; width: 24px; position: absolute;">
                            ${(this.attacker['hp'] < 1 || this.attacker['hp'] > 9) ? '' : '<img src="terrain/aw2/' + this.attacker['hp'] + '.gif" style="width: 12px; z-index: 2; position: absolute; bottom: 0; right: 0;">'}
                        </div>
                    </div>

                    <div class="calc-plus-summary-defend ${variableStyle}">
                        <div class="calc-plus-summary-info">
                            <span>
                                <img src="terrain/aw2/commtowericon.gif">
                                ${this.defender.towers}
                            </span>
                            <span>
                                <img src="terrain/capt.gif">
                                ${this.defender.cities}
                            </span>
                            <span>
                                <img src="terrain/coin.gif" class="coin">
                                ${this.defender.funds}
                            </span>
                        </div>
                        <div class="calc-plus-summary-image ${variableStyle}">
                            <img src="${CO_LIST[this.defender.co.co_name.toLowerCase().replace(' ', '')].src}" style="width: 34px">
                        </div>
                        <div class="calc-plus-summary-image ${variableStyle}" ${this.defender.power === 'N' ? 'style="display: none;"' : 'style="border: none;"'}>
                            ${this.defender.power === 'Y' ? '<img src="terrain/aw2/redstar.gif" style="width: 23px">' : 
                            (this.defender.power === 'S' ? '<img src="terrain/aw2/bluestar.gif" style="width: 23px">' : '')}
                        </div>
                        <div class="calc-plus-summary-image ${variableStyle}">
                            <img src="terrain/aw2/${defenderCountry+this.defender['terrain']['terrain_name'].toLowerCase().replaceAll(' ', '').replaceAll('?', '')}.gif" style="z-index: 0; width: 24px">
                            <img src="terrain/ani/${this.defender['country']['code']}${this.defender['unit']['units_name'].toLowerCase()}.gif" style="z-index: 1; width: 24px; position: absolute;">
                            ${(this.defender['hp'] < 1 || this.defender['hp'] > 9) ? '' : '<img src="terrain/aw2/' + this.defender['hp'] + '.gif" style="width: 12px; z-index: 2; position: absolute; bottom: 0; right: 0;">'}
                        </div>
                    </div>
                </div>
            `;
        }
        return displayHtml;
    }

    generateHeaderHTML(variableStyle, atRoot) {
        let headerHtml = '';
        if (this.isFocused) {
            headerHtml = `
                <div class="calc-plus-node-headers ${variableStyle}" style="height: ${INDENT*2}px;">
                    <div style="display: flex; flex-direction: column; width: 50%">
                        <span>Attacker</span>
                        <span class="calc-plus-select-attacker ${this.selectingAttacker ? 'clicked' : ''}"> [Select] </span>
                    </div>
                    <div style="display: flex; flex-direction: column; width: 50%">
                        <span>Defender</span>
                        ${atRoot ? '<span class="calc-plus-select-defender ' + (this.selectingDefender ? 'clicked' : '') + '"> [Select] </span>' : ''}
                    </div>
                </div>
            `;
        } else {
            headerHtml = `
            <div class="calc-plus-node-headers ${variableStyle}" style="height: ${INDENT*2}px;">
                <div style="display: flex; flex-direction: column; width: 50%">
                    <span>Attacker</span>
                </div>
                <div style="display: flex; flex-direction: column; width: 50%">
                    <span>Defender</span>
                </div>
            </div>
            `;
        }
        return headerHtml;
    }

    delete() {
        //remove from parent
        let index = this.index;
        this.parent.children.splice(index, 1);

        //fix index
        let newIndex = 0;
        this.parent.children.forEach(child => {
            child.index = newIndex;
            newIndex++;
        });

        //delete children
        this.children.forEach(child => {
            child.delete();
        });

        //delete self
        this.self = null;
    }

    //finds node by id, return node
    findNode(id) {
        if (this.id === id) {
            return this;
        } else {
            let foundNode = null;
            this.children.forEach(child => {
                const node = child.findNode(id);
                if (node) {
                    foundNode = node;
                }
            });
            return foundNode;
        }
    }

    getHTML() {
        try {
            let html = "";
            html += this.generateHTML();
            
            let focused = "";
            for (const child of this.children) {
                if (child.isFocused === false) {
                    html += child.getHTML();
                } else {
                    focused += child.getHTML();
                }
            }

            html += focused;
            return html;
        } catch (error) {
            console.error("Error in getHTML:", error);
        }
    }

    // returns defender next state post attack
    computeNextState() {
        const nextDefender = structuredClone(this.defender);

        let attackerDamage;
        let maxHP;

        if (this.doCounterBreakSwap()) {
            attackerDamage = this.luckModeOn
                ? this.luckDamage
                : Math.max(0, this.calcResults.minCounterDamageMin);

            maxHP = Math.max(0, this.attackerDisplayHP - attackerDamage);
        } else {
            attackerDamage = this.luckModeOn
                ? this.luckDamage
                : Math.max(0, this.calcResults.attackDamageMin);

            maxHP = Math.max(0, this.defenderDisplayHP - attackerDamage);
        }

        nextDefender.hp = maxHP;

        return {
            defender: nextDefender,
            defenderMaxHP: maxHP,
            defenderDisplayHP: maxHP,
            defenderMaxCities: this.defender.cities,
            defenderMaxTowers: this.defender.towers,
            defenderMaxFunds: this.defender.funds
        };
    }

    // builds next node
    genNextNode(id) {
        const state = this.computeNextState();

        const nextAttacker = structuredClone(DEFAULT_ATTACKER);
        nextAttacker.country = this.attacker.country;

        const node = new CalcNode(
            nextAttacker,
            state.defender,
            id,
            this.builtinCalc,
            this.safeModeOn,
            this.luckModeOn,
            this.lookupModeOn
        );

        Object.assign(node, state);

        return node;
    }

    // sets this.calcResults
    updateCalcResults() {
        const attacker_ammo = this.attacker.unit.units_ammo;
        const defender_ammo = this.defender.unit.units_ammo;
        this.attacker.unit.units_ammo = (this.attackerNoAmmoToggled) ? 0 : 1;
        this.defender.unit.units_ammo = (this.defenderNoAmmoToggled) ? 0 : 1;
        // check if counter break, swap attacker / defender
        this.calcResults = this.doCounterBreakSwap() ? this.builtinCalc.calculate(this.defender, this.attacker, this.luckModeOn ? this.luckValue : null) :
                                                       this.builtinCalc.calculate(this.attacker, this.defender, this.luckModeOn ? this.luckValue : null);
        this.attacker.unit.units_ammo = attacker_ammo;
        this.defender.unit.units_ammo = defender_ammo;
    }

    // calc result probability
    calcResultProbability(result) {
        let probability = null;
        if (this.children.length === 0) {
            let node = this;
            const attackers = [];
            let defender;
            while (node != null) {
                attackers.unshift(node.attacker);
                defender = node.defender;
                node = node.parent;
            }
            probability = this.builtinCalc.calcResultProbability(attackers, defender, result);
        }
        return probability;
    }

    // updates slider attributes based on current luck value
    updateLuckSlider(luck) {
        this.luckValue = luck;
        this.luckProbability = this.calcLuckRollProbability(this.attacker, luck);

        this.updateCalcResults();

        this.luckDamage = Math.max(0, this.calcResults.attackDamageMin);
        this.luckFunds = this.calcResults.attackFundsMin;
    }

    // updates slider attributes based on current lookup value
    updateLookupSlider(hp) {
        this.lookupValue = hp;
        this.lookupProbability = this.calcResultProbability(hp);
    }

    // cascading update for this node and all children
    refactor() {
        if (!this.isValid) {
            this.removeFocus();
        }

        if (this.luckModeOn) {
            this.updateLuckSlider(this.luckValue);
        } else if (this.lookupModeOn) {
            this.updateCalcResults();
            this.updateLookupSlider(this.lookupValue);
        } else {
            this.updateCalcResults();
        }

        const state = this.computeNextState();

        for (const child of this.children) {
            child.defender = structuredClone(state.defender);
            child.defenderMaxHP = state.defenderMaxHP;
            child.defenderDisplayHP = state.defenderDisplayHP;
            child.defenderMaxCities = state.defenderMaxCities;
            child.defenderMaxTowers = state.defenderMaxTowers;
            child.defenderMaxFunds = state.defenderMaxFunds;
            child.defenderNoAmmoToggled = this.defenderNoAmmoToggled;

            child.attacker.towers = this.attacker.towers;
            child.attacker.cities = this.attacker.cities;
            child.attacker.funds = this.attacker.funds;
            child.attacker.power = this.attacker.power;
            child.attacker.co = this.attacker.co;
            child.attacker.weather = this.attacker.weather;
            child.defender.weather = this.defender.weather;


            child.isValid = (child.defenderDisplayHP > 0) && this.isValid;
            child.refactor();
        }
    }

    // toggle ds_snow and updates calc results
    // snow may only be toggled off if DS Olaf power is not active
    // snow is toggled for self and all children
    toggleSnow(isSnowing) {
        if ((!(this.attacker.co.co_name === 'DS Olaf' && this.attacker.power !== 'N') && 
             !(this.defender.co.co_name === 'DS Olaf' && this.defender.power !== 'N')) ||
             isSnowing || !this.safeModeOn) {
            this.attacker.weather = (isSnowing) ? 'ds_snow' : null;
            this.defender.weather = this.attacker.weather;

            // update calc
            this.updateCalcResults();

            // cascade
            this.children.forEach(child => {
                child.toggleSnow(isSnowing);
            });
        }
    }

    // Normalizes between different versions of COs
    normalizeCO() {
        // aw1 no SCOP
        if (this.attacker.power === 'S' && !CO_DATA[this.attacker.co.co_name.toLowerCase().replace(' ', '')].Global.SCOP) {
            this.attacker.power = 'Y';
        }
        if (this.defender.power === 'S' && !CO_DATA[this.defender.co.co_name.toLowerCase().replace(' ', '')].Global.SCOP) {
            this.defender.power = 'Y';
        }

        // vonbolt no COP
        if (this.attacker.power === 'Y' && !CO_DATA[this.attacker.co.co_name.toLowerCase().replace(' ', '')].Global.COP) {
            this.attacker.power = 'S';
        }
        if (this.defender.power === 'Y' && !CO_DATA[this.defender.co.co_name.toLowerCase().replace(' ', '')].Global.COP) {
            this.defender.power = 'S';
        }

        if ((this.attacker.co.co_name !== 'DS Olaf') && (this.defender.co.co_name !== 'DS Olaf')) {
            // remove snow if neither is DS Olaf
            this.toggleSnow(false);
        } else if (((this.attacker.co.co_name === "DS Olaf" && this.attacker.power !== 'N') ||
                    (this.defender.co.co_name === "DS Olaf" && this.defender.power !== 'N'))) {
            // add snow if DS Olaf power is active
            this.toggleSnow(true);
        }
    }
}

/////////////////////////////////////////////////////
// CalcTree                                        // 
/////////////////////////////////////////////////////
class CalcTree {
    constructor(id, builtinCalc, safeModeOn, luckModeOn, lookupModeOn) {
        this.builtinCalc = builtinCalc;
        this.root = new CalcNode(structuredClone(DEFAULT_ATTACKER), structuredClone(DEFAULT_DEFENDER), id, builtinCalc, safeModeOn, luckModeOn, lookupModeOn);
        this.root.isRoot = true;
        this.activeNode = this.root;
        this.root.orient(0,0);
    }

    // cascading mode update
    updateModes(safeModeOn, luckModeOn, lookupModeOn) {
        this.root.updateModes(safeModeOn, luckModeOn, lookupModeOn);
    }

    // get dict with tree data
    dump() {
        return {"root":this.root.dump()};
    }

    //refactor the active node
    refactor() {
        this.activeNode.refactor();
    }

    //returns html of each node
    getHTML() {
        return this.root.getHTML();
    }

    //find node by id, set as active, return node
    selectNode(id) {
        let node = this.root.findNode(id);
        if (node) {
            this.activeNode = node;
        }
        return node;
    }

    //returns height of tallest node
    getHeight() {
        return this.root.height;
    }

    //returns width of all nodes + offset
    getWidth() {
        return this.root.getMaxDepth() * (SIZE_X + OFFSET) - OFFSET;
    }
}

/////////////////////////////////////////////////////
// BuiltinCalculator                               //
/////////////////////////////////////////////////////
class BuiltinCalculator {
    constructor() {
        this.damageCache = new Map(); // damage result cache for cumulative probability calcs
    }
    
    // return dict containing min/max attack and counter damage
    calculate(attacker, defender, luck=null) {
        let result = {
            'attackDamageMin': 0,
            'attackDamageMax': 0,
            'attackFundsMin': 0,
            'attackFundsMax': 0,
            'attackLuckRoll': luck,

            'minCounterDamageMin': 0,
            'minCounterDamageMax': 0,
            'minCounterFundsMin': 0,
            'minCounterFundsMax': 0,

            'maxCounterDamageMin': 0,
            'maxCounterDamageMax': 0,
            'maxCounterFundsMin': 0,
            'maxCounterFundsMax': 0
        };
        if (!this.canAttack(attacker, defender)) {
            return result;
        }
        let attack = this.calc(attacker, defender, false, luck);
        result.attackDamageMin = attack.min;
        result.attackDamageMax = attack.max;
        result.attackFundsMin = this.getDamageCost(defender, attack.min);
        result.attackFundsMax = this.getDamageCost(defender, attack.max);

        let counter = {"max":0, "min":0};
        const attack_min = Math.max(attack.max, 0);
        const attack_max = Math.max(attack.min, 0);

        if (this.canCounter(attacker, defender)) {
            // min attack (min counter)
            if (attack_min < defender.hp) {
                defender.hp -= attack_min;
                counter = this.calc(defender, attacker, true);
                defender.hp += attack_min;

                result.minCounterDamageMin = counter.min;
                result.minCounterDamageMax = counter.max;
                result.minCounterFundsMin = this.getDamageCost(attacker, counter.min);
                result.minCounterFundsMax = this.getDamageCost(attacker, counter.max);
            }

            // max attack (max counter)
            if (attack_max < defender.hp) {
                defender.hp -= attack_max;
                counter = this.calc(defender, attacker, true);
                defender.hp += attack_max;

                result.maxCounterDamageMin = counter.min;
                result.maxCounterDamageMax = counter.max;
                result.maxCounterFundsMin = this.getDamageCost(attacker, counter.min);
                result.maxCounterFundsMax = this.getDamageCost(attacker, counter.max);
            }
        }
        // console.log("Attacker:", attacker, "\nDefender:", defender, "\nResult:", result);
        return result;
    }

    // get min/max damage values of an attack
    // negative values can result from negative luck
    calc(attacker, defender, is_counter, luck=null) {
        // Damage% = (B*Av/100 + L-Lb)*(HPa/10)*((200-(Dv+Dtr*HPd))/100)
        const base = this.getBase(attacker, defender);
        const attackValue = this.getAttack(attacker, is_counter);
        const minLuck = this.lookupGlobal(attacker, "bad_luck");
        const maxLuck = this.lookupGlobal(attacker, "good_luck");
        const attackerHP = this.getDisplayHP(attacker);
        const defenseValue = this.getDefense(defender, attacker);
        
        let minDamage = 0;
        let maxDamage = 0;

        if (Number.isInteger(luck)) {
            // calc with set luck roll
            minDamage = (base * attackValue / 100 + luck) * (attackerHP / 10) * ((200 - defenseValue) / 100);
            maxDamage = minDamage;
        } else {
            // calc with min and max luck
            minDamage = (base * attackValue / 100 - minLuck) * (attackerHP / 10) * ((200 - defenseValue) / 100);
            maxDamage = (base * attackValue / 100 + maxLuck) * (attackerHP / 10) * ((200 - defenseValue) / 100);            
        }

        // rounding rule
        const minRounded = Math.trunc(Math.ceil(minDamage * 20) / 20);
        const maxRounded = Math.trunc(Math.ceil(maxDamage * 20) / 20);

        return {"min": minRounded, "max": maxRounded};
    }

    // returns true if defender can counter attacker
    canCounter(attacker, defender) {
        if (this.canAttack(defender, attacker)) {
            return !this.isIndirect(defender) && !this.isIndirect(attacker);
        } else {
            return false;
        }
    }

    // get base attack damage
    getBase(attacker, defender) {
        if(this.lookupAttackData(attacker, defender, "AMMO") && (UNIT_LIST[attacker.unit.units_name.toLowerCase()].units_ammo === 0 || attacker.unit.units_ammo > 0)) {
            return this.lookupAttackData(attacker, defender, "PRIMARY"); // primary weapon
        } else {
            return this.lookupAttackData(attacker, defender, "SECONDARY"); // secondary weapon
        }
    }

    // get attack as percentage. 100 = no firepower boost
    getAttack(attacker, is_counter) {
        // CO D2D/COP/SCOP
        let coBonus = this.lookupUnit(attacker, "attack");

        // towers
        let towerBonus = attacker.towers / 10;

        // Jake plains bonus
        if (attacker.co.co_name === "Jake") {
            coBonus += ["plain", "hpiperubble", "vpiperubble"].includes(attacker.terrain.terrain_name.toLowerCase().replaceAll(" ", "")) ? this.lookupGlobal(attacker, "attack_bonus_plain") : 0;
        } 
        // colin power of money
        else if (attacker.co.co_name === "Colin" && attacker.power === "S") {
            coBonus += 3 * attacker.funds / 100000;
        }
        // kindle
        else if (attacker.co.co_name === "Kindle") {
            // urban bonus
            coBonus += (this.onProp(attacker)) ? this.lookupGlobal(attacker, "attack_bonus_prop") : 0;
            // high society
            if (attacker.power === "S") {
                coBonus += 3 * attacker.cities / 100;    
            }
        }
        // koal
        else if (attacker.co.co_name === "Koal") {
            coBonus += (attacker.terrain.terrain_name.toLowerCase().includes("road")) ? this.lookupGlobal(attacker, "attack_bonus_road") : 0;
        }
        // lash
        else if (attacker.co.co_name === "Lash") {
            // no bonus for air units
            if (![11, 12, 13, 14, 30, 968731].includes(attacker.unit.units_id)) {
                let terrain_def = attacker.terrain.terrain_defense / 10;
                if (attacker.power === "S") {
                    // scop x2 bonus
                    terrain_def *= 2;
                }
                coBonus += terrain_def;
            }
        }
        // javier
        else if (attacker.co.co_name === "Javier") {
            towerBonus *= this.lookupGlobal(attacker, "tower_multiplier");
        }
        // ds olaf
        else if (attacker.co.co_name === "DS Olaf") {
            if (attacker.weather === "ds_snow") {
                coBonus += 0.2;
            }
        }

        // Kanbei / Sonja counter 
        if (is_counter && ["Kanbei", "Sonja", "DS Kanbei"].includes(attacker.co.co_name)) {
            const temp_power = attacker.power;
            attacker.power = "N";
            const d2d = 1 + this.lookupUnit(attacker, "attack");
            attacker.power = temp_power;
            const adjusted_bonus = 1 + towerBonus + coBonus - d2d;
            const counter = 1 + this.lookupGlobal(attacker, "counter_bonus");
            return Math.trunc(d2d * counter * 100 + adjusted_bonus * 100);
        } else {
            return Math.trunc(100 + coBonus * 100 + towerBonus * 100);
        }
    }

    // get defense as percentage. 100 = no defense boost
    getDefense(defender, attacker) {
        const attacker_indirect = this.isIndirect(attacker);

        // CO D2D/COP/SCOP
        let coBonus = this.lookupUnit(defender, "defense");

        // javier
        if (defender.co.co_name === "Javier") {
            let tower_defense = defender.towers / 10;
            tower_defense *= this.lookupGlobal(defender, "tower_multiplier");
            coBonus += tower_defense;

            // indirect defense
            if (attacker_indirect) {
                coBonus += this.lookupGlobal(defender, "indirect_defense");
            }
        }

        // terrain
        let terrain_def;
        if ([11, 12, 13, 14, 30, 968731].includes(defender.unit.units_id)) {
            terrain_def = 0;
        } else {
            let base_def = defender.terrain.terrain_defense;

            // aw1 drake
            if (defender.co.co_name === "AW1 Drake") {
                // naval units +2 stars
                if ([15, 16, 17, 18, 28, 29].includes(defender.unit.units_id)) {
                    base_def += 2;
                }
            }

            // DS Sonja
            if (attacker.co.co_name === 'DS Sonja') {
                base_def = Math.max(0, base_def - this.lookupGlobal(attacker, 'terrain_star_penalty'));
            }

            // lash scop
            if (defender.co.co_name === "Lash" && defender.power === "S") {
                base_def *= 2;
            }

            terrain_def =  base_def * this.getDisplayHP(defender) / 100;
        }

        return Math.trunc(100 + coBonus * 100 + terrain_def * 100);
    }

    // true if attack is valid, attacker can damage defender and has ammo
    canAttack(attacker, defender) {
        return !(
            (this.lookupAttackData(attacker, defender, "PRIMARY") === 0 &&
            this.lookupAttackData(attacker, defender, "SECONDARY") === 0)
            ||
            ((attacker.unit.units_ammo === 0 && UNIT_LIST[attacker.unit.units_name.toLowerCase()].units_ammo > 0) &&
            this.lookupAttackData(attacker, defender, "SECONDARY") === 0)
        );
    }
    
    // lookup global data
    lookupGlobal(unit, key) {
        const name = unit.co.co_name.toLowerCase().replace(' ', '');
        const power = (unit.power === "N") ? "D2D" : (unit.power === "Y") ? "COP" : "SCOP";
        return CO_DATA[name]["Global"][power][key];
    }

    // lookup unit specific data
    lookupUnit(unit, key) {
        const name = unit.co.co_name.toLowerCase().replace(' ', '');
        const power = (unit.power === "N") ? "D2D" : (unit.power === "Y") ? "COP" : "SCOP";
        return CO_DATA[name]["Units"][unit.unit.units_id][power][key];
    }

    // get HP as displayed on map
    getDisplayHP(unit) {
        return Math.ceil(unit.hp/10);
    }

    // True if unit is an indirect
    isIndirect(unit) {
        // arty, rocket, missile, bship, piperunner, carrier
        return [7, 8, 10, 15, 960900, 29].includes(unit.unit.units_id);
    }

    // True if unit terrain is a property
    onProp(unit) {
        return (unit.terrain.terrain_defense === 3 && !unit.unit.units_name.toLowerCase().includes("silo")) ||
               (unit.terrain.terrain_defense === 4 && unit.unit.units_name.toLowerCase().includes("hq"));
    }

    // returns cost of unit damage (defender charge)
    getDamageCost(unit, damage) {
        if (damage <= 0 ) {
            return 0;
        }

        const old_hp = unit.hp;
        const old_display = this.getDisplayHP(unit);
        
        let hp_delta;
        if (damage >= old_hp) {
            // unit killed
            hp_delta = old_display;
        } else {
            const new_hp = old_hp - damage;
            unit.hp = new_hp;
            const new_display = this.getDisplayHP(unit);
            unit.hp = old_hp;
            hp_delta = old_display - new_display;
        }
        // get cost
        const cost_per_hp = this.lookupGlobal(unit, "unit_cost") * UNIT_LIST[unit.unit.units_name.toLowerCase()].cost / 10;
        return cost_per_hp * hp_delta;
    }

    // look up unit attack data by attacker and defender unit id
    lookupAttackData(attacker, defender, key) {
        const row = [0, 9, 6, 7, 13, 15, 28, 968731, 12, 29, 16, 11, 1, 17, 3, 2, 1141438, 10, 46, 960900, 5, 8, 30, 18, 14, 4].indexOf(attacker.unit.units_id);
        const col = [0, 9, 6, 7, 13, 15, 28, 968731, 12, 29, 16, 11, 1, 17, 3, 2, 1141438, 10, 46, 960900, 5, 8, 30, 18, 14, 4].indexOf(defender.unit.units_id);
        switch(key) {
            case "PRIMARY":
                return PRIMARY_DAMAGE[row][col];
            case "SECONDARY":
                return SECONDARY_DAMAGE[row][col];
            case "AMMO":
                return AMMO_USE[row][col];
        }
    }

    // build mapping of luck value -> (good, bad) combinations
    getLuckDistribution(goodLuck, badLuck) {
        const counts = [];

        for (let lg = 0; lg <= goodLuck; lg++) {
            for (let lb = 0; lb <= badLuck; lb++) {
                const luck = lg - lb;

                let entry = counts.find(e => e.luck === luck);
                if (entry)
                    entry.count++;
                else
                    counts.push({ luck, count: 1 });
            }
        }

        return counts;
    }

    // convert attacker/defender pair to key for self.damageCache
    getDamageCacheKey(attacker, defender) {
        return JSON.stringify([attacker, defender]);
    }

    // build map of attack damage -> count
    getDamageDistribution(attacker, defender) {
        const key = this.getDamageCacheKey(attacker, defender);

        if (this.damageCache.has(key))
            return this.damageCache.get(key);

        const bad = this.lookupGlobal(attacker, "bad_luck");
        const good = this.lookupGlobal(attacker, "good_luck");

        const damageCounts = new Map();

        for (const {luck, count} of this.getLuckDistribution(good, bad)) {

            const damage = Math.max(0, this.calc(attacker, defender, false, luck).min);

            damageCounts.set(damage, (damageCounts.get(damage) || 0) + count);
        }

        const result = [...damageCounts].map(([damage, count]) => ({
            damage,
            count
        }));

        this.damageCache.set(key, result);

        return result;
    }

    // Calc the cumulative probability of defender.hp <= resultHP
    calcResultProbability(attackers, defender, resultHP) {
        let totalCount = 1;

        for (const attacker of attackers) {
            const bad = this.lookupGlobal(attacker, "bad_luck");
            const good = this.lookupGlobal(attacker, "good_luck");

            totalCount *= (bad + 1) * (good + 1);
        }

        let resultCount = 0;

        const recurse = (index, hp, count) => {

            // all attackers finished
            if (index === attackers.length) {
                if (hp <= resultHP)
                    resultCount += count;
                return;
            }

            const attacker = attackers[index];

            const damageDist = this.getDamageDistribution(
                attacker,
                { ...defender, hp }
            );

            damageDist.forEach(({ damage, count: damageCount }) => {

                const nextHP = Math.max(0, hp - damage);

                recurse(
                    index + 1,
                    nextHP,
                    count * damageCount
                );
            });
        };

        recurse(0, defender.hp, 1);

        // console.log("Probability: ", 100 * resultCount / totalCount, "Cache Size: ", this.damageCache.size);
        return 100 * resultCount / totalCount;
    }
}

/////////////////////////////////////////////////////
// DamageCalculator                                // 
/////////////////////////////////////////////////////
class DamageCalculator {
    constructor() {
        this.nextID = -1;
        this.calcTreeList = [];
        this.safeModeOn = true;
        this.luckModeOn = false;
        this.lookupModeOn = false;
        this.displayDevOptions = false;
        this.overlay = null; // handled by buildCalculator()
        this.zindex = Z_INDEX;
        this.builtinCalc = new BuiltinCalculator();
        this.addNewTree();
        this.buildCalculator();
        this.currentElement = null;
        this.currentNode = null;
        this.clickSelectMode = 'N'; //N: None, A: Attacker, D: Defender
        this.clickedUnit = null;
        this.isMenuOpen = {
            'select-co': false,
            'select-terrain': false,
            'select-unit': false
        };
    }

    // load session
    loadSession() {
        const data = JSON.parse(sessionStorage.getItem(SESSION_DATA_KEY));
        // console.log("Loading: ", data);
        if (data) {
            // clear default root
            this.deleteNode(0);
            // load data
            this.nextID = data.nextID;
            this.zindex = data.zindex;
            // dev options
            this.safeModeOn = !data.safeModeOn;
            this.toggleSafeMode();
            this.luckModeOn = !data.luckModeOn;
            this.toggleLuckMode();
            this.lookupModeOn = !data.lookupModeOn;
            this.toggleLookupMode();
            this.displayDevOptions = data.displayDevOptions;
            if (data.displayDevOptions) {
                this.displayDevOptions = false;
                this.toggleDevOptions();
            }
            // element data
            const calc = document.getElementById("calc-plus");
            calc.style.width = data.width;
            calc.style.height = data.height;
            calc.style.display = data.display;
            // build trees
            for (const tree of data.trees) {
                this.addNewTree();
                this.activeNode.load(tree.root);
                this.activeCalcTree.length = tree.length;
                this.activeCalcTree.root.refactor();
                this.activeCalcTree.root.orient(0,0);
            }
            
            const calcDisplay = document.getElementById("calc-plus-display");
            calcDisplay.innerHTML = this.getInnerHTML();
        }
    }

    // save session
    saveSession() {
        const data = {};
        // calc data
        data.nextID = this.nextID;
        data.safeModeOn = this.safeModeOn;
        data.luckModeOn = this.luckModeOn;
        data.lookupModeOn = this.lookupModeOn;
        data.displayDevOptions = this.displayDevOptions;
        data.zindex = this.zindex;
        // element data
        const calc = document.getElementById("calc-plus");
        data.width = calc.style.width;
        data.height = calc.style.height;
        data.display = calc.style.display;
        // trees
        const trees = [];
        for (const tree of this.calcTreeList) {
            trees.push(tree.dump());
        }
        data.trees = trees;

        // console.log("Saving: ", data);
        sessionStorage.setItem(SESSION_DATA_KEY, JSON.stringify(data));
    }

    //clear session
    clearSession() {
        sessionStorage.removeItem(SESSION_DATA_KEY);
    }

    //copy attacker and defender from old DC. returns bool
    copyFromDC(node) {
        // get old dc data
        const data = this.getOldCalcValues();
        // console.log(data);

        if (data) {
            //attacker
            node.attacker = data.attacker;
            node.attackerNoAmmoToggled = (data.attacker.unit.units_ammo == 0);
            node.attacker.hp *= 10;
            node.attackerDisplayHP = node.attacker.hp;
            // defender
            node.defender = data.defender;
            node.defenderNoAmmoToggled = (data.defender.unit.units_ammo == 0);
            node.defender.hp *= 10;
            node.defenderDisplayHP = node.defender.hp;

            node.normalizeCO();

            // console.log(node.attacker, node.defender);
            return true;
        }
        return false; // fail
    }

    // get values from AWBW DC
    getOldCalcValues() {
        const sides = ["calculator-attack", "calculator-defend"];
        let data = {};

        try {
            sides.forEach(sideClass => {
                const sideEl = document.querySelector(`.${sideClass}`);

                const co_src = sideEl.querySelector(".selected-co img")?.src || null;
                const unit_src = sideEl.querySelector(".selected-unit img")?.src || null;
                const unit_base = unit_src.split("/").slice(-1)[0].split(".gif")[0];
                const terrainEl = sideEl.querySelector(".terrain.option");
                // const terrainStars = parseInt(terrainEl?.querySelector(".terrain-stars p")?.textContent || "0");
                const powerImgs = Array.from(sideEl.querySelectorAll(".power-options img"));
                const cop_class = powerImgs[0]?.className || null;
                const scop_class = powerImgs[1]?.className || null;
                const ammo_display = sideEl.querySelector(".red-border-strikethru")?.style.display || null;

                // get all inputs and their values
                const inputs = {};
                sideEl.querySelectorAll("input").forEach(input => {
                    const key = input.closest("div")?.className || `input_${Math.random()}`;
                    inputs[key] = input.value;
                });

                // prepare data
                const co = co_src.split("/").slice(-1)[0].split(".png")[0];
                const country = unit_base.substring(0,2);
                const unit = unit_base.substring(2);
                const terrain = this.terrainSignatureLookupElement(terrainEl.querySelector("img")) || "plain";
                const power = (cop_class) ? 'Y' : (scop_class) ? 'S' : 'N';
                const ammo = (ammo_display) ? 1 : 0;
                const hp = Math.max(1, (parseInt(inputs["hp-options"]) || 10));
                const cities = parseInt(inputs["city-options"]) || 0;
                const funds = parseInt(inputs["fund-options"]) || 0;
                const towers = parseInt(inputs["tower-options"]) || 0;

                const k = sideClass.split("-")[1] + "er";
                data[k] = {
                    "cities": cities,
                    "co": CO_LIST[co],
                    "country": COUNTRY_LIST[country],
                    "funds": funds,
                    "hp": hp,
                    "power": power,
                    "terrain": TERRAIN_DATA[terrain],
                    "towers": towers,
                    "unit": structuredClone(UNIT_LIST[unit])
                };

                data[k]["unit"]["units_ammo"] = ammo;
            });
        } catch (error) {
            console.log('Error reading data from old DC: ', error);
            // fail
            data = null;
        }

        return data;
    }

    // look up image name from image element
    terrainSignatureLookupElement(element) {
        const canvas = document.createElement('canvas');
        canvas.width = element.naturalWidth;
        canvas.height = element.naturalHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(element, 0, 0);

        const pixels = Array.from(ctx.getImageData(0, 0, canvas.width, canvas.height).data);

        let hash = FNV_OFFSET;

        function update(byte) {
            hash = ((hash ^ BigInt(byte)) * FNV_PRIME) & FNV_MASK;
        }

        update(canvas.width >> 8);
        update(canvas.width & 0xff);
        update(canvas.height >> 8);
        update(canvas.height & 0xff);

        for (const byte of pixels) update(byte);

        const sig = hash.toString(16).padStart(16, "0");
        // console.log(sig, TERRAIN_SIGNATURES[sig]);
        return TERRAIN_SIGNATURES[sig] || null;
    }

    // toggle overlay for input hooking
    setOverlayHook(status) {
        if (status) {
            const gamemap = document.getElementById('map-background');
            const gamemap_rect = gamemap.getBoundingClientRect();
            this.overlay.style.top = gamemap_rect.top + "px";
            this.overlay.style.left = gamemap_rect.left + "px";
            this.overlay.style.width = gamemap_rect.width + "px";
            this.overlay.style.height = gamemap_rect.height + "px";
            this.overlay.style.zIndex = Z_INDEX - 2;
        } else {
            this.overlay.style.width = "0px";
            this.overlay.style.height = "0px";
            this.overlay.style.zIndex = -1;
        }
    }

    // cascading update of modes
    updateModes() {
        for (const tree of this.calcTreeList) {
            tree.updateModes(this.safeModeOn, this.luckModeOn, this.lookupModeOn);
        }
    }

    // toggle safe mode and swap out icon
    toggleSafeMode() {
        this.safeModeOn = !this.safeModeOn;
        const button = document.getElementById("calc-plus-safe");

        button.title = `Safe Mode is ${this.safeModeOn ? 'On' : 'Off'}. Click to toggle.`;
        const img = button.querySelector("img");
        img.src = browser.runtime.getURL('/images/' + (this.safeModeOn ? 'lock' : 'unlock') + '_icon.png');
        const display = document.getElementById("calc-plus-display");

        this.updateModes();
        display.innerHTML = this.getInnerHTML(); //refresh display
    }

    setMode(mode) {
        this.luckModeOn = mode === "luck";
        this.lookupModeOn = mode === "lookup";

        this.updateModeButtons();

        const display = document.getElementById("calc-plus-display");
        this.updateModes();
        display.innerHTML = this.getInnerHTML();
    }

    updateModeButtons() {
        const modes = [
            {
                id: "luck",
                enabled: this.luckModeOn,
                button: "calc-plus-luck-mode-toggle",
                icon: "luck"
            },
            {
                id: "lookup",
                enabled: this.lookupModeOn,
                button: "calc-plus-lookup-mode-toggle",
                icon: "lookup"
            }
        ];

        for (const mode of modes) {
            const button = document.getElementById(mode.button);
            button.title = `${mode.id[0].toUpperCase() + mode.id.slice(1)} Mode is ${mode.enabled ? "On" : "Off"}. Click to toggle.`;
            button.querySelector("img").src = browser.runtime.getURL(
                `/images/${mode.enabled ? "showing" : "hiding"}_${mode.icon}_icon.png`
            );
        }
    }

    toggleLuckMode() {
        this.setMode(this.luckModeOn ? null : "luck");
    }

    toggleLookupMode() {
        this.setMode(this.lookupModeOn ? null : "lookup");
    }

    // show/hide dev options
    toggleDevOptions() {
        this.displayDevOptions = !this.displayDevOptions;
        for (const id of ["calc-plus-safe", "calc-plus-clear"]) {
            const button = document.getElementById(id);
            button.style.display = this.displayDevOptions ? "block" : "none";
        }

        const display = document.getElementById("calc-plus-display");
        display.innerHTML = this.getInnerHTML(); //refresh display
    }

    //shrink to default size
    shrinkCalculator() {
        //wrong numbers probably, but the calc has a min size in CSS
        const calc = document.getElementById("calc-plus");
        calc.style.width = SIZE_X + 'px';
        calc.style.height = SIZE_Y_FOCUSED + 'px';
    }

    orient() {
        this.calcTreeList.forEach(tree => {
            tree.root.orient(0, 0);
        });
    }

    //return next id, increment id
    getNextID() {
        this.nextID++;
        return this.nextID;
    }

    //refactor the active set
    refactor() {
        this.activeCalcTree.refactor();
    }

    //finds node by id, sets as active and returns node
    selectNode(id) {
        let node = null;
        for (const calcTree of this.calcTreeList) {
            node = calcTree.selectNode(id);
            if (node) {
                this.activeCalcTree = calcTree;
                break;
            }
        }
        return node;
    }

    //deletes node by id. if node is root, delete tree as well
    deleteNode(id) {
        const node = this.selectNode(id);
        if (node.id === this.activeCalcTree.root.id) {
            //get index of tree
            let index = 0;
            for (let i = 0; i < this.calcTreeList.length; i++) {
                if (this.calcTreeList[i].root.id === node.id) {
                    index = i;
                    break;
                }
            }
            this.calcTreeList.splice(index,1);//remove tree
            //JS garbage collection should take care of Tree and Node memory reclaimation automatically....?
        } else {
            node.delete(); //remove node
        }

        this.activeCalcTree = null;
        this.activeNode = null;

        if (this.calcTreeList.length > 0) {
            this.activeCalcTree = this.calcTreeList[0];
            this.activeNode = this.activeCalcTree.root;
        }
    }

    //returns HTML code for display element
    getInnerHTML() {
        let html = "";
        let y = 0;
        for(let i = 0; i < this.calcTreeList.length; i++) {
            html += `<div class="calc-plus-tree" style="width: ${this.calcTreeList[i].getWidth()}px; height: ${this.calcTreeList[i].getHeight()}px; top: ${y}px;">${this.calcTreeList[i].getHTML()}</div>`;
            y += this.calcTreeList[i].getHeight() + TREE_OFFSET;
        }
        //add and copy button
        html += `<div class="calc-plus-ctrls-tray">
                    <div class="calc-plus-ctrls calc-plus-ctrls-new" title="New Calc">
                        <img src="${browser.runtime.getURL('/images/new_calc_icon_20x20.png')}">
                    </div>
                    <div class="calc-plus-ctrls calc-plus-ctrls-copy" title="Copy From AWBW Damage Calculator">
                        <img src="${browser.runtime.getURL('/images/copy_calc_icon_20x20.png')}">
                    </div>
                </div>`;
        return html;
    }

    addNewTree() {
        this.calcTreeList.push(new CalcTree(this.getNextID(), this.builtinCalc, this.safeModeOn, this.luckModeOn, this.lookupModeOn));
        this.activeCalcTree = this.calcTreeList[this.calcTreeList.length-1];
        this.activeNode = this.activeCalcTree.root;
    }

    bringToFront() {
        this.zindex = Z_INDEX;
        const calcPlus = document.getElementById("calc-plus");
        calcPlus.style.zIndex = this.zindex;
    }

    sendToBack() {
        this.zindex -= 1;
        const calcPlus = document.getElementById("calc-plus");
        calcPlus.style.zIndex = this.zindex;
    }

    //returns the max depth out of all sets
    getMaxDepth() {
        let max = 0;
        this.calcTreeList.forEach(calcTree => {
            max = Math.max(max, calcTree.root.getMaxDepth());
        });
        return max;
    }

    updateWindowSize() {
        const calc = document.getElementById("calc-plus");
        const width = (this.getMaxDepth() + 1) * (SIZE_X + OFFSET) + 16;//root is depth 0
        const button_height = 22; //add calc button
        let height = 44 + button_height + (this.calcTreeList.length - 1) * TREE_OFFSET;
        this.calcTreeList.forEach(calcTree => {
            height += calcTree.root.height;
        });
        calc.style.width = width + 'px';
        calc.style.height = height + 'px';
    }

    // read input values from node
    updateInputs(node, element) {
        if (node && element) {
            //hp
            const hp = element.getElementsByClassName('hp-input');
            if (hp.length === 2) {
                node.attackerDisplayHP = (isNaN(parseInt(hp[0].value))) ? 1 : Math.max(1, Math.min(parseInt(hp[0].value), 100));
                node.defenderDisplayHP = (isNaN(parseInt(hp[1].value))) ? 1 : Math.max(1, Math.min(parseInt(hp[1].value), node.defenderMaxHP));
                node.attacker['hp'] = node.attackerDisplayHP;
                node.defender['hp'] = node.defenderDisplayHP;
            }
            //cities
            const cities = element.getElementsByClassName('city-input');
            if (cities.length === 2) {
                node.attacker['cities'] = (isNaN(parseInt(cities[0].value))) ? 0 : Math.max(0, parseInt(cities[0].value));
                node.defender['cities'] = (isNaN(parseInt(cities[1].value))) ? 0 : Math.max(0, parseInt(cities[1].value));
            }
            //towers
            const towers = element.getElementsByClassName('tower-input');
            if (towers.length === 2) {
                node.attacker['towers'] = (isNaN(parseInt(towers[0].value))) ? 0 : Math.max(0, parseInt(towers[0].value));
                node.defender['towers'] = (isNaN(parseInt(towers[1].value))) ? 0 : Math.max(0, parseInt(towers[1].value));
            }
            //funds
            const funds = element.getElementsByClassName('funds-input');
            if (funds.length === 2) {
                node.attacker['funds'] = (isNaN(parseInt(funds[0].value))) ? 0 : Math.max(0, parseInt(funds[0].value));
                node.defender['funds'] = (isNaN(parseInt(funds[1].value))) ? 0 : Math.max(0, parseInt(funds[1].value));
            }
            //luck
            if (this.luckModeOn) {
                const slider = element.querySelector('.calc-plus-luck-slider');
                node.luckValue = parseInt(slider.value);
            }
            //lookup
            if (this.lookupModeOn && node.children.length === 0) {
                const slider = element.querySelector('.calc-plus-lookup-slider');
                node.lookupValue = parseInt(slider.value);
            }

        }
    }

    dragMenus(deltaX, deltaY) {
        for (const key in this.isMenuOpen) {
            if (this.isMenuOpen[key]) {
                let menu = document.getElementById('calc-plus-' + key);
                menu.style.left = (parseInt(menu.style.left) + deltaX) + 'px';
                menu.style.top = (parseInt(menu.style.top) + deltaY) + 'px';
            }
        }
    }

    // Show/hide calc
    toggleCalculator() {
        this.bringToFront();
        const dc = document.getElementById('calc-plus');
        if (dc.style.display === 'flex') {
            // toggle off
            this.clickSelectMode = 'N';
            this.setOverlayHook(false);
            dc.style.display = 'none';
        } else {
            // toggle on
            dc.style.display = 'flex';
        }
        for (const key in this.isMenuOpen) {
            this.closeMenu(key);
        }
    }

    calcMenuPosition(childRect, parentRect, offsetX, offsetY) {
        return ([childRect.x-parentRect.x+offsetX, childRect.y+childRect.height-parentRect.y+offsetY]);
    }
    
    closeMenu(menuKey) {
        if (this.isMenuOpen[menuKey]) {
            this.isMenuOpen[menuKey] = false;
            const menu = document.getElementById('calc-plus-' + menuKey);
            menu.style.display = 'none';
        }
    }

    openMenu(menuKey, node, portrait, offsetX, offsetY) {
        this.isMenuOpen[menuKey] = true;
        const menu = document.getElementById('calc-plus-' + menuKey);
        menu.style.display = 'inline';
        if (node && portrait) {
            const player = portrait.parentNode.parentNode.parentNode.classList[0].replace('calculator-', '');
            menu.setAttribute('player-id', player);
            menu.setAttribute('node-id', node.id);
            if (menuKey === 'select-co') {
                const co = (player === 'attack') ? node.attacker.co.co_name : node.defender.co.co_name;
                const page = CO_LIST[co.toLowerCase().replace(' ', '')].page;

                menu.querySelectorAll('.calc-plus-co-menu-tabs button').forEach(button => {
                    button.classList.toggle('active', String(button.dataset.page) === String(page));
                });

                menu.querySelectorAll('.calc-plus-co-menu-page').forEach(panel => {
                    panel.classList.toggle('active', String(panel.dataset.page) === String(page));
                });
            }
            //locate menu
            const childRect = portrait.getBoundingClientRect();
            const parentRect = menu.parentNode.getBoundingClientRect();
            const menuPosition = this.calcMenuPosition(childRect, parentRect, offsetX, offsetY);
            menu.style.left = menuPosition[0] + 'px';
            menu.style.top = menuPosition[1] + 'px';
        }
    }

    // Returns unit at coords or null (move planner)
    async getUnitDataMovePlanner(x, y, unit_element) {
        if (!unit_element) {
            return null;
        }
        // console.log(unit_element);

        // check if replay is active
        const params = new URLSearchParams(window.location.search);
        let url;
        let replay;
        let games_id;
        let ndx;
        if (window.location.href.includes("replays_id=")) {
            replay = true;
            games_id = parseInt(params.get("replays_id"));
            ndx = parseInt(params.get("ndx"));
            url = `${GAME_DISPLAY_ENDPOINT}?games_id=${games_id}&ndx=${ndx}`;
        } else {
            replay = false;
            games_id = parseInt(params.get("games_id"));
            url = `${GAME_DISPLAY_ENDPOINT}?games_id=${games_id}`;
        }

        // fetch game state at start of turn
        let response = await (await fetch(url)).text();

        if (!response) {
            return null;
        }

        // Get id of current player
        const game_html = new DOMParser().parseFromString(response, "text/html")
        const players_html = game_html.getElementsByClassName("player-overview-container");
        let current_pid;

        for (const player_html of players_html) {
            if (player_html.getElementsByClassName("current-turn-arrow").length) {
                current_pid = parseInt(player_html.id.replace(/^player/, ""));
                break;
            }
        }

        if (!current_pid) {
            return null;
        }

        let players;
        let tiles;
        let buildings;
        if (replay) {
            const turnDay = parseInt(game_html.querySelector(".game-header-day").textContent.match(/\d+/)[0]);

            // fetch game state at start of turn
            response = await (await fetch(REPLAY_DATA_ENDPOINT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    "gameId": games_id,
                    "initial": false,
                    "turn": ndx,
                    "turnDay": turnDay,
                    "turnPId": current_pid
                })
            })).text();

            if (!response) {
                return null;
            }

            const data = JSON.parse(response);
            players = data.gameState.players;
            tiles = data.gameState.terrain;
            buildings = data.gameState.buildings;
        } else {
            // fetch current game data
            const response = await (await fetch(GAME_DATA_ENDPOINT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({"playersID": current_pid})
            })).text();

            if (!response) {
                return null;
            }

            // parse game data
            const data = JSON.parse(response);
            players = data.players;
            tiles = data.terrain;
            buildings = data.buildings;
        }

        // console.log(players, tiles, buildings);

        if (!players || !tiles || !buildings) {
            return null;
        }

        // extract clicked unit tile
        const building_id = buildings[x]?.[y]?.buildings_id;
        let terrain_id;
        let terrain_name;
        let terrain_defense;
        if (building_id) {
            // extract current building state
            const building_name = document.getElementById(`building_${building_id}`).querySelector("img").src.match(/\/([^/]+)\.gif/)[1];
            terrain_id = TERRAIN_DATA[building_name].terrain_id;
            terrain_name = TERRAIN_DATA[building_name].terrain_name;
            terrain_defense = TERRAIN_DATA[building_name].terrain_defense;

        } else {
            // regular tile
            const tile = tiles[x][y];
            terrain_id = tile.terrain_id;
            terrain_name = tile.terrain_name;
            terrain_defense = tile.terrain_defense;
        }

        // extract unit data
        const hp = parseInt(unit_element.querySelector('img[id$="rightIcon"]')?.src.match(/\/([^/]+)\.gif/)?.[1]) * 10 || 100;
        const unit_img = unit_element.querySelector('img:not([id])')?.src.match(/\/([^/]+)\.gif/)?.[1].replace(/^gs_/, "");
        const units_name = unit_img.slice(2);
        const units_id = UNIT_LIST[units_name].units_id;
        const countries_code = unit_img.slice(0, 2);

        // get player by country
        let clicked_unit_player;
        for (const player of Object.values(players)) {
            if (player.countries_code === countries_code) {
                clicked_unit_player = player;
                break;
            }
        }

        if (!clicked_unit_player) {
            return null;
        }

        // console.log(clicked_unit_player);

        // get tower / prop count
        let towers = 0;
        let props = 0;
        for (const building of Object.values(buildings).flatMap(Object.values)) {
            const building_name = document.getElementById(`building_${building.buildings_id}`).querySelector("img").src.match(/\/([^/]+)\.gif/)[1];
            // check if owned by clicked player
            if (building_name.startsWith(clicked_unit_player.countries_name.toLowerCase().replaceAll(" ", ""))) {
                props++;
                // console.log(building.terrain_name);
                if (building.terrain_name.includes("Tower")) {
                    towers++;
                }
            }
        }

        return {
            "cities": props,
            "co": CO_LIST[clicked_unit_player.co_name.toLowerCase().replace(' ', '')],
            "country": {"code": clicked_unit_player.countries_code, "name": clicked_unit_player.countries_name.replace(" ", "").toLowerCase()},
            "funds": clicked_unit_player.players_funds,
            "hp": hp,
            "power": clicked_unit_player.players_co_power_on,
            "terrain": {"terrain_name": terrain_name, "terrain_id": terrain_id, "terrain_defense": terrain_defense},
            "towers": towers,
            "unit": {"units_ammo": 1, "units_name": units_name.replaceAll(" ", ""), "units_id": units_id}
        };
    }

    // Returns unit at coords or null (replay open)
    async getUnitDataReplay(x, y, unit_element, info_element) {
        if (!unit_element || !info_element) {
            return null;
        }

        // console.log(unit_element, info_element);

        // get clicked unit id
        const unit_id = parseInt(unit_element.dataset.unitId);
        if (!unit_id) {
            return null;
        }

        // Get id of current player
        const players_html = document.getElementsByClassName("player-overview-container");
        let current_pid = null;

        for (const player_html of players_html) {
            if (player_html.getElementsByClassName("current-turn-arrow").length) {
                current_pid = parseInt(player_html.id.replace(/^player/, ""));
                break;
            }
        }

        if (!current_pid) {
            return null;
        }

        const params = new URLSearchParams(window.location.search);
        const gameId = parseInt(params.get("games_id"));
        const turn = parseInt(params.get("ndx"));
        const turnDay = parseInt(document.querySelector(".game-header-day").textContent.match(/\d+/)[0]);

        // fetch game state at start of turn
        const response = await (await fetch(REPLAY_DATA_ENDPOINT, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "gameId": gameId,
                "initial": false,
                "turn": turn,
                "turnDay": turnDay,
                "turnPId": current_pid
            })
        })).text();

        if (!response) {
            return null;
        }

        const data = JSON.parse(response);
        const players = data.gameState.players;
        const units = data.gameState.units;
        const tiles = data.gameState.terrain;
        const buildings = data.gameState.buildings;
        const actions = data.actions;

        if (!players || !units || !tiles || !buildings || !actions) {
            return null;
        }

        let clicked_unit = units[unit_id];
        if (!clicked_unit) {
            // check builds
            for (const action of Object.values(actions)) {
                if (action.action === "Build") {
                    if (action.newUnit.units_id === unit_id) {
                        clicked_unit = action.newUnit;
                        clicked_unit.generic_id = UNIT_LIST[clicked_unit.units_name.toLowerCase().replace(" ", "")].units_id;
                        break;
                    }
                }
            }
        }
        const clicked_unit_player = players[clicked_unit.units_players_id];
        // console.log(clicked_unit_player, clicked_unit);

        if (!clicked_unit_player || !clicked_unit) {
            return null;
        }

        let clicked_player_prop_diff = 0;
        let clicked_player_tower_diff = 0;

        // parse actions
        for (const action of Object.values(actions)) {
            // captures (cities / towers)
            if (action.action === "Capt") {
                // check if cap completed
                if (action.buildingInfo.buildings_capture === 20) {
                    // get current building country
                    const building_element = [...document.querySelectorAll(".game-building")].find(element => parseInt(element.dataset.buildingId) === action.buildingInfo.buildings_id);
                    const current_building_name = building_element.querySelector("img").src.match(/\/([^/]+)\.gif/)[1];

                    // check if player lost building
                    if (buildings[action.buildingInfo.buildings_x][action.buildingInfo.buildings_y].buildings_players_id === clicked_unit_player.players_id) {
                        // check if cap occured yet
                        if (action.buildingInfo.terrain_name.toLowerCase().replaceAll(" ", "") === current_building_name) {
                            // console.log("Lost prop: ", current_building_name, action.buildingInfo.buildings_x, action.buildingInfo.buildings_y);
                            buildings[action.buildingInfo.buildings_x][action.buildingInfo.buildings_y].terrain_name = TERRAIN_DATA[current_building_name].terrain_name;
                            buildings[action.buildingInfo.buildings_x][action.buildingInfo.buildings_y].terrain_id = TERRAIN_DATA[current_building_name].terrain_id;
                            
                            clicked_player_prop_diff--;
                            if (current_building_name.includes("tower")) {
                                clicked_player_tower_diff--;
                            }
                        }

                    }
                    // check if player gained building
                    else if (data.gameState.currentTurnPId === clicked_unit_player.players_id) {
                        // check if cap occured yet
                        if (action.buildingInfo.terrain_name.toLowerCase().replaceAll(" ", "") === current_building_name) {
                            // console.log("Gained prop: ", current_building_name, action.buildingInfo.buildings_x, action.buildingInfo.buildings_y);
                            buildings[action.buildingInfo.buildings_x][action.buildingInfo.buildings_y].terrain_name = TERRAIN_DATA[current_building_name].terrain_name;
                            buildings[action.buildingInfo.buildings_x][action.buildingInfo.buildings_y].terrain_id = TERRAIN_DATA[current_building_name].terrain_id;

                            clicked_player_prop_diff++;
                            if (current_building_name.includes("tower")) {
                                clicked_player_tower_diff++;
                            }
                        }
                    }
                }
            }
            // pipe seam
            else if (action.action === "AttackSeam") {
                // check if clicked unit occupies rubble tile
                if (action.seamX === x && action.seamY === y) {
                    // check if seam is destroyed
                    if (action.seamHp <= 0) {
                        // check if attack has happened
                        const pipe_element = [...document.querySelectorAll(".game-building")].find(element => parseInt(element.dataset.x) === action.seamX && parseInt(element.dataset.y) === action.seamY);
                        const current_pipe_name = pipe_element.querySelector("img").src.match(/\/([^/]+)\.gif/)[1];

                        if (current_pipe_name.includes("rubble")) {
                            // console.log("Pipe Seam Destroyed: ", x, y);

                            // set to rubble
                            buildings[x][y].terrain_id = parseInt(buildings[x][y].terrain_id) + 2;
                            buildings[x][y].terrain_name = buildings[x][y].terrain_name.replace("Seam", "Rubble");
                            buildings[x][y].terrain_defense = 1;
                        }
                    }
                }
            }
        }

        // funds
        const player_data_element = document.getElementById(`player${clicked_unit_player.players_id}`);
        const funds = parseInt(player_data_element.querySelector(".player-funds")?.textContent) || 0;

        // power
        const cop_element = player_data_element.querySelector(".cop-on-text");
        const power = cop_element?.style.visibility === "visible" ? (cop_element.textContent === "SUPER" ? "S" : "Y") : "N";

        // hp
        const hp = parseInt(info_element.querySelector(".unit-info-hp .amount")?.textContent) * 10 || 100;

        // ammo
        const ammo = Math.max(0, parseInt(info_element.querySelector(".unit-info-ammo .amount")?.textContent));

        // terrain
        const tile = buildings[x][y] || tiles[x][y];

        return {
            "cities": parseInt(clicked_unit_player.numProperties) + clicked_player_prop_diff,
            "co": CO_LIST[clicked_unit_player.co_name.toLowerCase().replace(' ', '')],
            "country": {"code": clicked_unit_player.countries_code, "name": clicked_unit_player.countries_name.replace(" ", "").toLowerCase()},
            "funds": funds,
            "hp": hp,
            "power": power,
            "terrain": {"terrain_name": tile.terrain_name, "terrain_id": tile.terrain_id, "terrain_defense": tile.terrain_defense},
            "towers": parseInt(clicked_unit_player.towers) + clicked_player_tower_diff,
            "unit": {"units_ammo": ammo, "units_name": clicked_unit.units_name.replaceAll(" ", ""), "units_id": clicked_unit.generic_id}
        };
    }

    // Returns unit at coords or null
    async getUnitData(x, y) {
        // Get id of current player
        const players_html = document.getElementsByClassName("player-overview-container");
        let id = null;

        for (const player_html of players_html) {
            const current = player_html.getElementsByClassName("current-turn-arrow");

            if (current.length) {
                id = player_html.id.replace(/^player/, "");
                break;
            }
        }

        if (!id) {
            return null;
        }

        // fetch current game data
        const response = await (await fetch(GAME_DATA_ENDPOINT, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({"playersID": id})
        })).text();

        if (!response) {
            return null;
        }

        // parse game data
        const data = JSON.parse(response);
        const players = data.players;
        const units = data.units;
        const tiles = data.terrain;
        const buildings = data.buildings;

        const unit = Object.values(units).find(u => u.units_x === x && u.units_y === y) || null;

        // console.log("Source: ", unit);
        if (!unit) {
            return null;
        }

        const tile = Object.values(buildings).flatMap(Object.values).find(t => t.buildings_x === x && t.buildings_y === y)
            || Object.values(tiles).flatMap(Object.values).find(t => t.tiles_x === x && t.tiles_y === y)
            || null;

        const player = Object.values(players).find(p => p.players_id === unit.units_players_id) || null;

        // console.log("Unit: ", unit, "Tile: ", tile, "Player: ", player);

        // construct unit data
        if (!tile || !player) {
            return null;
        }

        return {
            "cities": parseInt(player.numProperties) || 0,
            "co": CO_LIST[clicked_unit_player.co_name.toLowerCase().replace(' ', '')],
            "country": {"code": player.countries_code, "name": player.countries_name.replace(" ", "").toLowerCase()},
            "funds": parseInt(player.players_funds) || 0,
            "hp": parseInt(unit.units_hit_points) * 10 || 100,
            "power": player.players_co_power_on,
            "terrain": {"terrain_name": tile.terrain_name, "terrain_id": tile.terrain_id, "terrain_defense": tile.terrain_defense},
            "towers": parseInt(player.towers) || 0,
            "unit": {"units_ammo": unit.units_ammo, "units_name": unit.units_name.replaceAll(" ", ""), "units_id": unit.generic_id}
        };
    }

    // Returns CO menu HTML
    buildCOMenu() {
        return `
            <div class="calc-plus-co-menu" id="calc-plus-select-co" node-id="00" player-id="?" style="display: none; position: absolute; z-index: ${Z_INDEX}; top:0px; left:0px; width:155px;">

                <div class="calc-plus-co-menu-tabs">
                    <button class="active" data-page="0">AWBW</button>
                    <button data-page="1">AW1</button>
                    <button data-page="2">AWDS</button>
                </div>

                <div class="calc-plus-co-menu-content">
                    <div class="calc-plus-co-menu-page active" data-page="0"></div>
                    <div class="calc-plus-co-menu-page" data-page="1"></div>
                    <div class="calc-plus-co-menu-page" data-page="2"></div>
                </div>
            </div>
        `;
    }

    //add calc
    buildCalculator() {
        const dc = document.getElementById('calculator');

        //insert html
        const co_menu = this.buildCOMenu();

        const terrain_menu = `
        <div class="terrain terrain-menu" id="calc-plus-select-terrain" node-id="00" player-id="?" style="display: none; position: absolute; z-index: ${Z_INDEX}; top:0px; left:0px; width:135px;">
            <img class="calc-plus-terrain-image" src="terrain/ani/plain.gif">
            <img class="calc-plus-terrain-image" src="terrain/ani/mountain.gif">
            <img class="calc-plus-terrain-image" src="terrain/ani/wood.gif">
            <img class="calc-plus-terrain-image" src="terrain/ani/hriver.gif">
            <img class="calc-plus-terrain-image" src="terrain/ani/hroad.gif">
            <img class="calc-plus-terrain-image" src="terrain/ani/hbridge.gif">
            <img class="calc-plus-terrain-image" src="terrain/ani/sea.gif">
            <img class="calc-plus-terrain-image" src="terrain/ani/hshoal.gif">
            <img class="calc-plus-terrain-image" src="terrain/ani/reef.gif">
            <img class="calc-plus-terrain-image" src="terrain/ani/orangestarcity.gif">
            <img class="calc-plus-terrain-image" src="terrain/ani/orangestarbase.gif">
            <img class="calc-plus-terrain-image" src="terrain/ani/orangestarairport.gif">
            <img class="calc-plus-terrain-image" src="terrain/ani/orangestarport.gif">
            <img class="calc-plus-terrain-image" src="terrain/ani/orangestarhq.gif">
            <img class="calc-plus-terrain-image" src="terrain/ani/orangestarcomtower.gif">
            <img class="calc-plus-terrain-image" src="terrain/ani/orangestarlab.gif">
        </div>
        `; 
        const unit_menu = `
        <div class="unit unit-menu" id="calc-plus-select-unit" node-id="00" player-id="?" style="display: none; position: absolute; z-index: ${Z_INDEX}; top:0px; left:0px; width:166px;">
            <img class="calc-plus-unit-image" src="terrain/ani/osinfantry.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/osmech.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/osmd.tank.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/ostank.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/osrecon.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/osapc.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/osartillery.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/osrocket.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/osanti-air.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/osmissile.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/osfighter.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/osbomber.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/osb-copter.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/ost-copter.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/osbattleship.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/oscruiser.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/oslander.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/ossub.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/osneotank.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/ospiperunner.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/osblackbomb.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/osmegatank.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/osblackboat.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/osstealth.gif">
            <img class="calc-plus-unit-image" src="terrain/ani/oscarrier.gif">
        </div>
        `;
        const HTMLstring = `
            <div id="calc-plus" class="calc-plus" move="false" mouse="false" style="left: 200px; top: 200px; width: 358px; height: 278px; z-index: ${this.zindex};">
                <header id="calc-plus-header" class="calc-plus-header">
                    Damage Calculator +
                    <span style="display: flex;">
                        <div class="reverse-info-box" id="calc-plus-help" style="margin-top: 1px; margin-right: 9px;">
                            ?
                            <div class="info-box-text" style="right:0px; width:180px;">
                                Damage Calculator Plus by Sketch_Turner<br>
                                Version ${CURRENT_VERSION}<br>
                                <a href="https://github.com/Sketch-Turner/AWBW-Damage-Calculator-Plus#awbw-damage-calculator-plus" target="_blank">User Guide</a><br>
                                <a href="https://github.com/Sketch-Turner/AWBW-Damage-Calculator-Plus?#bugs" target="_blank">Bug Reporting</a><br>
                                See you on the Global League. Good luck, have fun!!
                            </div>
                        </div>
                        <div title="Safe Mode is ${this.safeModeOn ? 'On' : 'Off'}. Click to toggle." id="calc-plus-safe" style="display: none; margin-top: 4px; margin-right: 9px; height: 16px;"><img src="${browser.runtime.getURL('/images/' + (this.safeModeOn ? 'lock' : 'unlock') + '_icon.png')}"></div>
                        <div title="Clear Session Data" id="calc-plus-clear" style="display: none; margin-top: 4px; margin-right: 9px; height: 16px;"><img src="${browser.runtime.getURL('/images/clear_session_icon.png')}"></div>                        
                        <div title="Luck Mode is ${this.luckModeOn ? 'On' : 'Off'}. Click to toggle." id="calc-plus-luck-mode-toggle" style=" margin-top: 4px; margin-right: 9px; height: 16px;"><img src="${browser.runtime.getURL('/images/' + (this.luckModeOn ? 'showing_luck' : 'hiding_luck') + '_icon.png')}"></div>
                        <div title="Lookup Mode is ${this.lookupModeOn ? 'On' : 'Off'}. Click to toggle." id="calc-plus-lookup-mode-toggle" style="margin-top: 4px; margin-right: 9px; height: 16px;"><img src="${browser.runtime.getURL('/images/' + (this.lookupModeOn ? 'showing_lookup' : 'hiding_lookup') + '_icon.png')}"></div>                        <div title="Shrink" id="calc-plus-shrink" style="margin-top: 4px; margin-right: 9px; height: 16px;"><img src="${browser.runtime.getURL('/images/shrink_icon.png')}"></div>
                        <div title="Expand" id="calc-plus-grow" style="margin-top: 4px; margin-right: 9px; height: 16px;"><img src="${browser.runtime.getURL('/images/grow_icon.png')}"></div>
                        <div title="Hide" class="close-calc-plus">&#10005;</div>
                    </span>
                </header>
                <div id="calc-plus-display" class="calc-plus-display"> 
                    ${this.getInnerHTML()}
                </div>
            </div> 
            ${co_menu}
            ${terrain_menu}
            ${unit_menu}
        `;
    
        dc.insertAdjacentHTML('afterend', HTMLstring);

        //Header options
        const calculatorClose = document.querySelector(".close-calc-plus");
        calculatorClose.addEventListener("click", () => {
            this.toggleCalculator();
            this.saveSession(); //save session data
        });
        const calculatorShrink = document.getElementById("calc-plus-shrink");
        calculatorShrink.addEventListener("click", () => {
            this.shrinkCalculator();
            this.saveSession(); //save session data
        });
        const calculatorGrow = document.getElementById("calc-plus-grow");
        calculatorGrow.addEventListener("click", () => {
            this.updateWindowSize();
            this.saveSession(); //save session data
        });
        const calculatorSafe = document.getElementById("calc-plus-safe");
        calculatorSafe.addEventListener("click", () => {
            this.toggleSafeMode();
            this.saveSession(); //save session data
        });
        const calculatorClear = document.getElementById("calc-plus-clear");
        calculatorClear.addEventListener("click", () => {
            this.clearSession();
        });

        // luck slider
        const luckSlider = document.getElementById("calc-plus-luck-mode-toggle");
        luckSlider.addEventListener("click", () => this.toggleLuckMode());

        const lookupSlider = document.getElementById("calc-plus-lookup-mode-toggle");
        lookupSlider.addEventListener("click", () => this.toggleLookupMode());

        const grabHeader = document.getElementById("calc-plus-header");
        const calcPlus = document.getElementById("calc-plus");

        //detect key press to show safe mode unlock
        document.addEventListener("keydown", (event) => {
            if (event.key === "+") {
                // turn safe mode on when dev options are hidden
                if (this.displayDevOptions) {
                    this.safeModeOn = false; 
                    this.toggleSafeMode();  
                }

                this.toggleDevOptions();
                this.saveSession(); //save session data
            }
        });

        //if click on old dc, send dc+ to back
        dc.addEventListener("mousedown", () => this.sendToBack());

        let lastPosX = parseInt(calcPlus.style.left);
        let lastPosY = parseInt(calcPlus.style.top);

        grabHeader.addEventListener("mousedown", (event) => {
            this.bringToFront();
            grabHeader.mouse = "true";
            grabHeader.style.cursor = "grabbing";
            grabHeader.offsetX = event.clientX - lastPosX;
            grabHeader.offsetY = event.clientY - lastPosY;
        });

        document.addEventListener("mousemove", (event) => {
            if (grabHeader.mouse === "true") {
                grabHeader.style.cursor = "grabbing";
                let posX = event.clientX - grabHeader.offsetX;
                let posY = event.clientY - grabHeader.offsetY;

                let deltaX = posX-lastPosX;
                let deltaY = posY-lastPosY;

                lastPosX = posX;
                lastPosY = posY;

                calcPlus.style.left = posX + "px";
                calcPlus.style.top = posY + "px";
                //update position of menus
                this.dragMenus(deltaX, deltaY);
            }
        });

        document.addEventListener("mouseup", () => {
            if (grabHeader.mouse === "true") {
                grabHeader.mouse = "false";
                grabHeader.style.cursor = "grab";
            }
        });

        //Calc plus display
        const calcDisplay = document.getElementById("calc-plus-display"); 

        //Create overlay used for unit click detection. Used to detect unit selections.
        const overlay = document.createElement("div");
        overlay.id = "calc-plus-overlay";
        overlay.style.position = "fixed";
        overlay.style.zIndex = -1;
        overlay.style.pointerEvents = "auto";
        // overlay.style.background = "rgba(255, 0, 0, 0.5)";
        overlay.style.background = "transparent";

        // Get unit from click
        const overlayClick = async (event) => {
            // Temporary unhook to get top element
            this.setOverlayHook(false);

            // send mouse event
            const underlying = document.elementFromPoint(event.clientX, event.clientY);
            underlying.dispatchEvent(new MouseEvent("mousemove", {bubbles: true, clientX: event.clientX + window.scrollX, clientY: event.clientY + window.scrollY})); // set coords

            // get coords relative to game
            const coords = document.getElementById("coords").textContent.replace(/[()]/g, "");
            const x = Number(coords.split(",")[0]);
            const y = Number(coords.split(",")[1]);
            // console.log("Clicked: ", x, y);

            this.setOverlayHook(true);

            // check url to determine mode
            if (window.location.href.includes("moveplanner.php?")) {
                const unit_element = underlying.closest('span[id^="unit_"]');

                this.clickedUnit = await this.getUnitDataMovePlanner(x, y, unit_element);
            } else if (window.location.href.includes("&ndx=")) {
                // get info / unit elements
                const info_element = document.querySelector(".tile-info");
                const unit_element = underlying.closest(".game-unit");

                this.clickedUnit = await this.getUnitDataReplay(x, y, unit_element, info_element);
            } else {
                this.clickedUnit = await this.getUnitData(x, y);
            }

            if (this.clickedUnit) {
                // console.log(this.clickedUnit);
                if (this.clickedUnit) {
                    if (this.clickSelectMode === 'A') {
                        this.currentNode.attacker = structuredClone(this.clickedUnit);
                        this.currentNode.attackerAmmo = this.currentNode.attacker.unit.units_ammo;
                        this.currentNode.attackerDisplayHP = this.currentNode.attacker.hp;
                        this.currentNode.selectingAttacker = false;
                        if ([1, 5, 6, 14, 17, 28, 968731].includes(this.clickedUnit.unit.units_id)) { //inf, recon, apc, bboat, lander, tcopter, bbomb
                            this.currentNode.attackerNoAmmoToggled = false;
                        } else {
                            this.currentNode.attackerNoAmmoToggled = (this.clickedUnit.unit.units_ammo === 0);
                        }
                    }
                    else if (this.clickSelectMode === 'D') {
                        this.currentNode.defender = structuredClone(this.clickedUnit);
                        this.currentNode.defenderAmmo = this.currentNode.defender.unit.units_ammo;
                        this.currentNode.defenderDisplayHP = this.currentNode.defender.hp;
                        this.currentNode.selectingDefender = false;
                        if ([1, 5, 6, 14, 17, 28, 968731].includes(this.clickedUnit.unit.units_id)) { //inf, recon, apc, bboat, lander, tcopter, bbomb
                            this.currentNode.attackerNoAmmoToggled = false;
                        } else {
                            this.currentNode.attackerNoAmmoToggled = (this.clickedUnit.unit.units_ammo === 0);
                        }
                    }
                    this.clickSelectMode = 'N';
                    this.setOverlayHook(false);
                    this.currentNode.refactor(); //if current node calc has changed, need to update all children
                    this.orient();
                    calcDisplay.innerHTML = this.getInnerHTML(); // Update the display
                    this.saveSession(); //save session data
                }

                this.currentNode.normalizeCO()
            }
        };

        // Add event listener
        overlay.addEventListener('click', overlayClick, true); //move planner 
        document.body.appendChild(overlay);
        this.overlay = overlay;
      
        // Attach a single click event listener to the container  
        calcDisplay.addEventListener('click', (event) => {
            this.bringToFront();
        
            const addButton = event.target.closest('.calc-plus-ctrls-add');
            const deleteButton = event.target.closest('.calc-plus-ctrls-del');
            const newButton = event.target.closest('.calc-plus-ctrls-new');
            const copyButton = event.target.closest('.calc-plus-ctrls-copy');
            const svgNode = event.target.closest('.calc-plus-node');
            const toggleCOP = event.target.closest('.toggle-cop');
            const toggleSCOP = event.target.closest('.toggle-scop');
            const toggleAmmo = event.target.closest('.ammo-options');
            const toggleSnow = event.target.closest('.snow-button');
            const selectCO = event.target.closest('.selected-co');
            const selectTerrain = event.target.closest('.selected-terrain');
            const selectUnit = event.target.closest('.selected-unit');
            const toggleClickSelect = event.target.closest('.calc-plus-select-attacker') ? event.target.closest('.calc-plus-select-attacker') : event.target.closest('.calc-plus-select-defender');
            const inputField = event.target.closest('.text-input');
            const luckSlider = event.target.closest('.calc-plus-luck-slider');
                   
            let updateDisplay = false; //need to reposition nodes
            let updateCalc = false; //need to run calc again
            let updateWindow = false; //need to resize window
            let updateHTML = false; //need to render
            //let valueChanges = {'a_towers': false, 'a_cities': false, 'funds': false, 'power': false, 'co': false, 'd_towers': false, 'd_cities': false};
            
            if (newButton || copyButton) {
                for (const key in this.isMenuOpen) {
                    this.closeMenu(key);//close all menus
                }
                this.addNewTree();
                this.currentNode = this.activeCalcTree.activeNode;
                if (copyButton) {
                    // copy from old dc
                    if (!this.copyFromDC(this.currentNode)) {
                        // delete node if data could not be retrieved
                        this.deleteNode(this.currentNode.id);
                    }
                }
                this.currentNode.refactor(); //update calc
                //this.orient();
                this.updateWindowSize(); //resize window
                calcDisplay.innerHTML = this.getInnerHTML();//update display
                this.saveSession(); //save session data
            } else if (svgNode) {
                this.currentElement = svgNode;

                const id = parseInt(svgNode.getAttribute('data-id'));
                const selectedNode = this.selectNode(id);

                if (selectedNode) {
                    //update current node values
                    this.currentNode = selectedNode;

                    if (deleteButton) {
                        // Delete
                        for (const key in this.isMenuOpen) {
                            this.closeMenu(key);//close all menus
                        }

                        //set new current node
                        if (this.currentNode.parent) this.currentNode = this.currentNode.parent;
                        this.deleteNode(id);
                        updateCalc = true;
                        updateDisplay = true;
                        updateWindow = true;
                    } else if (addButton && selectedNode.isValid) {
                        // Add
                        for (const key in this.isMenuOpen) {
                            this.closeMenu(key);//close all menus
                        }
                        selectedNode.add(selectedNode.genNextNode(this.getNextID()));
                        updateCalc = true;
                        updateDisplay = true;
                        updateWindow = true;
                    } else if (toggleClickSelect && selectedNode.isValid) {
                        updateHTML = true;
                        for (const key in this.isMenuOpen) {
                            this.closeMenu(key);//close all menus
                        }
                        if (this.clickSelectMode === 'N') {
                            if (toggleClickSelect.classList[0] === 'calc-plus-select-attacker') {
                                this.clickSelectMode = 'A';
                                selectedNode.selectingAttacker = true;
                            } else if (toggleClickSelect.classList[0] === 'calc-plus-select-defender') {
                                this.clickSelectMode = 'D';
                                selectedNode.selectingDefender = true;
                            }
                            this.setOverlayHook(true); // Bring overlay to front
                        } else {
                            this.clickSelectMode = 'N';
                            selectedNode.selectingAttacker = false;
                            selectedNode.selectingDefender = false;
                            this.setOverlayHook(false); // Send overlay to back
                        }
                    } else if (toggleCOP && selectedNode.isValid) {
                        updateCalc = true;
                        updateDisplay = true;
                        for (const key in this.isMenuOpen) {
                            this.closeMenu(key);//close all menus
                        }
                        
                        if (selectedNode.depth === 0 || !this.safeModeOn) { 
                            //changes to root are always allowed
                            if (toggleCOP.parentNode.parentNode.parentNode.parentNode.classList[0].replace('calculator-', '') === 'attack') {
                                selectedNode.attacker['power'] = (selectedNode.attacker['power'] !== 'Y') ? 'Y' : 'N';
                                if (selectedNode.attacker.co.co_name === 'DS Olaf' && selectedNode.attacker.power === 'Y') {
                                    selectedNode.toggleSnow(true);
                                }
                            } else {
                                selectedNode.defender['power'] = (selectedNode.defender['power'] !== 'Y') ? 'Y' : 'N';
                                if (selectedNode.defender.co.co_name === 'DS Olaf' && selectedNode.defender.power === 'Y') {
                                    selectedNode.toggleSnow(true);
                                }
                            }
                        } else if (selectedNode.parent.attacker['power'] === 'N' && toggleCOP.parentNode.parentNode.parentNode.parentNode.classList[0].replace('calculator-', '') === 'attack') {
                            //if parent power is not active, attacker can toggle    
                            selectedNode.attacker['power'] = (selectedNode.attacker['power'] !== 'Y') ? 'Y' : 'N';
                            if (selectedNode.attacker.co.co_name === 'DS Olaf' && selectedNode.attacker.power === 'Y') {
                                selectedNode.toggleSnow(true);
                            }
                        }
                    } else if (toggleSCOP && selectedNode.isValid) {
                        updateCalc = true;
                        updateDisplay = true;
                        for (const key in this.isMenuOpen) {
                            this.closeMenu(key);//close all menus
                        }
                        
                        if (selectedNode.depth === 0 || !this.safeModeOn) { 
                            //changes to root are always allowed
                            if (toggleSCOP.parentNode.parentNode.parentNode.parentNode.classList[0].replace('calculator-', '') === 'attack') {
                                selectedNode.attacker['power'] = (selectedNode.attacker['power'] !== 'S') ? 'S' : 'N';
                                if (selectedNode.attacker.co.co_name === 'DS Olaf' && selectedNode.attacker.power === 'S') {
                                    selectedNode.toggleSnow(true);
                                }
                            } else {
                                selectedNode.defender['power'] = (selectedNode.defender['power'] !== 'S') ? 'S' : 'N';
                                if (selectedNode.defender.co.co_name === 'DS Olaf' && selectedNode.defender.power === 'S') {
                                    selectedNode.toggleSnow(true);
                                }
                            }
                        } else if (selectedNode.parent.attacker['power'] === 'N' && toggleSCOP.parentNode.parentNode.parentNode.parentNode.classList[0].replace('calculator-', '') === 'attack') {
                            //if parent power is not active, attacker can toggle    
                            selectedNode.attacker['power'] = (selectedNode.attacker['power'] !== 'S') ? 'S' : 'N';
                            if (selectedNode.attacker.co.co_name === 'DS Olaf' && selectedNode.attacker.power === 'S') {
                                selectedNode.toggleSnow(true);
                            }
                        }
                    } else if (toggleSnow && selectedNode.isValid) {
                        updateDisplay = true;

                        for (const key in this.isMenuOpen) {
                            this.closeMenu(key); // close all menus
                        }

                        // cant toggle off snow while DS Olaf power is active
                        if (!((selectedNode.attacker.co.co_name === "DS Olaf" && selectedNode.attacker.power !== 'N') ||
                              (selectedNode.defender.co.co_name === "DS Olaf" && selectedNode.defender.power !== 'N')) ||
                              !this.safeModeOn) {

                            if (selectedNode.depth === 0 || !this.safeModeOn) {
                                // changes to root are always allowed
                                if (toggleSnow.parentNode.parentNode.classList[0].replace('calculator-', '') === 'attack') {
                                    selectedNode.toggleSnow(!(selectedNode.attacker.weather === 'ds_snow'));
                                } else {
                                    selectedNode.toggleSnow(!(selectedNode.defender.weather === 'ds_snow'));
                                }
                            } else if (!selectedNode.parent.attacker.weather || !selectedNode.parent.defender.weather) {
                                // can toggle if parent weather permits
                                if (toggleSnow.parentNode.parentNode.classList[0].replace('calculator-', '') === 'attack') {
                                    selectedNode.toggleSnow(!(selectedNode.attacker.weather === 'ds_snow'));
                                } else {
                                    selectedNode.toggleSnow(!(selectedNode.defender.weather === 'ds_snow'));
                                }
                            }
                        }
                    } else if (toggleAmmo && selectedNode.isValid) {
                        updateCalc = true;
                        updateDisplay = true;

                        for (const key in this.isMenuOpen) {
                            this.closeMenu(key); // close all menus
                        }

                        if (selectedNode.depth === 0 || !this.safeModeOn) {
                            // changes to root are always allowed
                            if (toggleAmmo.parentNode.parentNode.classList[0].replace('calculator-', '') === 'attack') {
                                selectedNode.attackerNoAmmoToggled = !selectedNode.attackerNoAmmoToggled;
                            } else {
                                selectedNode.defenderNoAmmoToggled = !selectedNode.defenderNoAmmoToggled;
                            }
                        } else if (toggleAmmo.parentNode.parentNode.classList[0].replace('calculator-', '') === 'attack') {
                            selectedNode.attackerNoAmmoToggled = !selectedNode.attackerNoAmmoToggled;
                        } else {
                            if (!selectedNode.parent.defenderNoAmmoToggled) {
                                // if defender parent had ammo, defender can toggle
                                selectedNode.defenderNoAmmoToggled = !selectedNode.defenderNoAmmoToggled;
                            }
                        }
                    } else if (selectCO && selectedNode.isValid) {
                        updateCalc = true;
                        updateDisplay = true;
                        this.closeMenu('select-terrain');
                        this.closeMenu('select-unit');
                        //at root or safe mode off
                        if (selectedNode.depth === 0  || !this.safeModeOn) {
                            //select co
                            if (!selectedNode.isFocused) {
                                this.activeCalcTree.root.removeFocus();
                                selectedNode.setFocus(true);
                            }
                            // if menu not open
                            if (!this.isMenuOpen['select-co']) {
                                this.openMenu('select-co', selectedNode, selectCO, 5, 5);//node, portrait element
                            } else {
                                // if clicking same portrait, close menu
                                const menu = document.getElementById('calc-plus-select-co');
                                if (menu.getAttribute('player-id') === selectCO.parentNode.parentNode.parentNode.classList[0].replace('calculator-', '') && menu.getAttribute('node-id') === selectedNode.id) {
                                    this.closeMenu('select-co');
                                } else {
                                    //move menu
                                    const menuPosition = this.calcMenuPosition(selectCO.getBoundingClientRect(), menu.parentNode.getBoundingClientRect(), 5, 5);
                                    menu.setAttribute('player-id', selectCO.parentNode.parentNode.parentNode.classList[0].replace('calculator-', ''));
                                    menu.setAttribute('node-id', selectedNode.id);
                                    menu.style.left = menuPosition[0] + 'px';
                                    menu.style.top = menuPosition[1] + 'px';
                                }
                            }
                        }
                    } else if (selectTerrain && selectedNode.isValid) {
                        updateCalc = true;
                        updateDisplay = true;
                        this.closeMenu('select-co');
                        this.closeMenu('select-unit');
                        //at root, safe mode off, or attacker can change
                        if (selectedNode.depth === 0 || !this.safeModeOn || selectTerrain.parentNode.parentNode.parentNode.classList[0].replace('calculator-', '') === 'attack') {
                            const menu = document.getElementById('calc-plus-select-terrain');
                            let newCountry;
                            if (selectTerrain.parentNode.parentNode.parentNode.classList[0].replace('calculator-', '') === 'attack') {
                                newCountry = this.currentNode.attacker['country']['name'].toLowerCase();
                            } else {
                                newCountry = this.currentNode.defender['country']['name'].toLowerCase();
                            }
    
                            // use lab to find current country
                            const imgElements = menu.querySelectorAll(".calc-plus-terrain-image");
                            const oldCountry = imgElements[imgElements.length-1].src.split('ani/')[1].split('lab')[0];
    
                            // Iterate through the last 7 images and replace the substring
                            if (newCountry !== oldCountry) {
                                for (let i = imgElements.length - 7; i < imgElements.length; i++) {
                                    const imgElement = imgElements[i];
                                    const originalSrc = imgElement.getAttribute("src");
                                    const newSrc = originalSrc.replace(oldCountry, newCountry); // Replace with the desired new value
                                    imgElement.setAttribute("src", newSrc);
                                }
                            }
                            //select terrain
                            if (!selectedNode.isFocused) {
                                this.activeCalcTree.root.removeFocus();
                                selectedNode.setFocus(true);
                            }
                            // if menu not open
                            if (!this.isMenuOpen['select-terrain']) {
                                this.openMenu('select-terrain', selectedNode, selectTerrain, -6, 16);//node, portrait element
                            } else {
                                // if clicking same portrait, close menu
                                if (menu.getAttribute('player-id') === selectTerrain.parentNode.parentNode.parentNode.classList[0].replace('calculator-', '') && menu.getAttribute('node-id') === selectedNode.id) {
                                    this.closeMenu('select-terrain');
                                } else {
                                    //move menu
                                    const menuPosition = this.calcMenuPosition(selectTerrain.getBoundingClientRect(), menu.parentNode.getBoundingClientRect(), -6, 16);
                                    menu.setAttribute('player-id', selectTerrain.parentNode.parentNode.parentNode.classList[0].replace('calculator-', ''));
                                    menu.setAttribute('node-id', selectedNode.id);
                                    menu.style.left = menuPosition[0] + 'px';
                                    menu.style.top = menuPosition[1] + 'px';
                                }
                            }
                        }

                    } else if (selectUnit && selectedNode.isValid) {
                        updateCalc = true;
                        updateDisplay = true;
                        this.closeMenu('select-terrain');
                        this.closeMenu('select-co');
                        //at root, safe mode off, or attacker
                        if (selectedNode.depth === 0 || !this.safeModeOn || selectUnit.parentNode.parentNode.parentNode.classList[0].replace('calculator-', '') === 'attack') {
                            const menu = document.getElementById('calc-plus-select-unit');
                            let newCountry;
                            if (selectUnit.parentNode.parentNode.parentNode.classList[0].replace('calculator-', '') === 'attack') {
                                newCountry = this.currentNode.attacker['country']['code'];
                            } else {
                                newCountry = this.currentNode.defender['country']['code'];
                            }
                            // use lab to find current country
                            const imgElements = menu.querySelectorAll(".calc-plus-unit-image");
                            const oldCountry = imgElements[imgElements.length-1].src.split('ani/')[1].split('carrier')[0];

                            // Iterate through the last 7 images and replace the substring
                            if (newCountry !== oldCountry) {
                                for (let i = 0; i < imgElements.length; i++) {
                                    const imgElement = imgElements[i];
                                    const originalSrc = imgElement.getAttribute("src");
                                    const newSrc = originalSrc.replace(oldCountry, newCountry); // Replace with the desired new value
                                    imgElement.setAttribute("src", newSrc);
                                }
                            }
                            //select unit
                            if (!selectedNode.isFocused) {
                                this.activeCalcTree.root.removeFocus();
                                selectedNode.setFocus(true);
                            }
                            // if menu not open
                            if (!this.isMenuOpen['select-unit']) {
                                this.openMenu('select-unit', selectedNode, selectUnit, -4, 14);//node, portrait element
                            } else {
                                // if clicking same portrait, close menu
                                if (menu.getAttribute('player-id') === selectUnit.parentNode.parentNode.parentNode.classList[0].replace('calculator-', '') && menu.getAttribute('node-id') === selectedNode.id) {
                                    this.closeMenu('select-unit');
                                } else {
                                    //move menu
                                    const menuPosition = this.calcMenuPosition(selectUnit.getBoundingClientRect(), menu.parentNode.getBoundingClientRect(), -6, 16);
                                    menu.setAttribute('player-id', selectUnit.parentNode.parentNode.parentNode.classList[0].replace('calculator-', ''));
                                    menu.setAttribute('node-id', selectedNode.id);
                                    menu.style.left = menuPosition[0] + 'px';
                                    menu.style.top = menuPosition[1] + 'px';
                                }
                            }
                        }
                        
                    } else if (inputField && selectedNode.isValid) {
                        // updateCalc = true;
                        for (const key in this.isMenuOpen) {
                            this.closeMenu(key);//close all menus
                        }
                        
                        // valueChanges = this.updateInputs(this.currentNode, this.currentElement, valueChanges);

                    } else if (luckSlider && selectedNode.isValid) {
                        updateHTML = true;
                        updateCalc = true;
                        for (const key in this.isMenuOpen) {
                            this.closeMenu(key);//close all menus
                        }
                    } else { //click
                        // Focus node
                        for (const key in this.isMenuOpen) {
                            this.closeMenu(key);//close all menus
                        }
                        
                        if (selectedNode.isValid) {
                            if (!selectedNode.isFocused) {
                                // if (!selectedNode.parent.isFocused) {
                                //     this.activeCalcTree.root.removeFocus();
                                // }
                                selectedNode.setFocus(true);
                            } else {
                                if (event.clientY - svgNode.getBoundingClientRect().top <= INDENT * 2) {
                                    selectedNode.removeFocus();
                                }
                            }
                            updateWindow = true;
                            updateDisplay = true;
                        }

                    }
                    //update new node values
                    if (updateCalc) {
                        this.currentNode.refactor();//cascading update of current calc to all children
                    }
                    if (updateDisplay) {
                        this.orient(); //position and size node and all children correctly
                    }
                    if (updateWindow) {
                        this.updateWindowSize(); //resize window
                    }
                    if (updateCalc || updateDisplay || updateWindow || updateHTML) {
                        calcDisplay.innerHTML = this.getInnerHTML(); // update display
                        this.saveSession(); //save session data
                    }
                }
            }
        });

        //update slider val in real time
        calcDisplay.addEventListener("input", (event) => {
            const element = event.target.closest('.calc-plus-node');
            if (element) {
                const id = parseInt(element.getAttribute('data-id'));
                const node = this.selectNode(id);
                if (node) {
                    //update current node values
                    if (event.target.classList.contains('calc-plus-luck-slider')) {
                        node.updateLuckSlider(parseInt(event.target.value));
                        const parentElement = event.target.closest('.attacker-damage');
                        if (parentElement) {
                            parentElement.querySelector('.calc-plus-slider-value').innerHTML = ` <b>≥</b> ${node.luckValue} (${(Math.trunc(node.luckProbability * 100) / 100).toFixed(2)}%)`;
                            parentElement.querySelector('.calc-plus-slider-damage').textContent = `${node.luckDamage}%`;
                            parentElement.querySelector('.calc-plus-slider-funds').textContent = node.luckFunds;
                        }
                    } else if (event.target.classList.contains('calc-plus-lookup-slider')) {
                        node.updateLookupSlider(parseInt(event.target.value));
                        const parentElement = event.target.closest('.defender-damage');
                        if (parentElement) {
                            parentElement.querySelector('.calc-plus-lookup-value').innerHTML = ` <b>≤</b> ${node.lookupValue}`;
                            parentElement.querySelector('.calc-plus-lookup-probability').textContent = `${(Math.trunc(node.lookupProbability * 100) / 100).toFixed(2)}%`;
                        }
                    }
                }
            }
        });

        // Attach listener for scroll wheel
        calcDisplay.addEventListener("wheel", (event) => {
            if (!event.target.classList.contains("calc-plus-luck-slider") && !event.target.classList.contains("calc-plus-lookup-slider")) return;
            const slider = event.target;
            if (!slider) return;

            event.preventDefault();

            const delta = event.deltaY < 0 ? 1 : -1;

            slider.value = Math.min(Number(slider.max), Math.max(Number(slider.min), Number(slider.value) + delta));

            // Trigger input event so slider input is handled
            slider.dispatchEvent(new Event("input", { bubbles: true }));
            slider.dispatchEvent(new Event("change", { bubbles: true }));
        }, { passive: false });

        // Attach a input change event listener
        calcDisplay.addEventListener("change", (event) => {
            const element = event.target.closest('.calc-plus-node');
            //let valueChanges = {'a_towers': false, 'a_cities': false, 'funds': false, 'power': false, 'co': false, 'd_towers': false, 'd_cities': false};
            if (element) {
                //this.updateInputs(this.currentNode, this.currentElement);//update current node before getting new
                //this.currentElement = svgNode;

                const id = parseInt(element.getAttribute('data-id'));
                const node = this.selectNode(id);
        
                if (node) {
                    //update current node values
                    //this.currentNode = selectedNode;
                    this.updateInputs(node, element);
                    node.refactor(); //get new calc with updated values (cascading)
                    this.orient(); //position all nodes correctly
                    calcDisplay.innerHTML = this.getInnerHTML(); // Update the display
                    this.saveSession(); //save session data
                }
            }
        });

        //select co menu
        const selectCOMenu = document.getElementById('calc-plus-select-co');

        Object.entries(CO_LIST).forEach(([key, co]) => {
            const page = selectCOMenu.querySelector(`.calc-plus-co-menu-page[data-page="${co.page}"]`);

            if (!page) return;

            const img = document.createElement('img');
            img.src = co.src;
            img.className = 'co_portrait';
            img.dataset.co = key;

            page.appendChild(img);
        });

        selectCOMenu.addEventListener('click', (event) => {
            //detect tab
            const tab = event.target.closest('.calc-plus-co-menu-tabs button');
            if (tab) {
                const page = tab.dataset.page;

                selectCOMenu.querySelectorAll('.calc-plus-co-menu-tabs button').forEach(button => {
                    button.classList.toggle('active', button === tab);
                });

                selectCOMenu.querySelectorAll('.calc-plus-co-menu-page').forEach(panel => {
                    panel.classList.toggle('active', panel.dataset.page === page);
                });

                return;
            }

            //detect co
            const portrait = event.target.closest('.co_portrait');
            if (!portrait) return;

            const co = portrait.dataset.co;
            const node = this.currentNode;

            if (selectCOMenu.getAttribute('player-id') === 'attack') {
                node.attacker.co = CO_LIST[co];
            } else {
                node.defender.co = CO_LIST[co];
            }

            // fix discrepancies between co/weather/powers
            node.normalizeCO();

            this.closeMenu('select-co');
            this.currentNode.refactor();
            this.orient();
            calcDisplay.innerHTML = this.getInnerHTML();
            this.saveSession();
        });

        //select terrain
        const selectTerrainMenu = document.getElementById('calc-plus-select-terrain');
        selectTerrainMenu.addEventListener('click', (event) => {
            //let valueChanges = {'a_towers': false, 'a_cities': false, 'funds': false, 'power': false, 'co': false, 'd_towers': false, 'd_cities': false};
            //detect terrain
            let terrain = event.target.closest('.calc-plus-terrain-image').src.split('ani/')[1].split('.')[0].toLowerCase();

            //detect node
            const node = this.currentNode;
            //check for building
            if (terrain.includes(node.attacker['country']['name'].toLowerCase()) || terrain.includes(node.defender['country']['name'].toLowerCase())) {
                terrain = terrain.replace(node.attacker['country']['name'].toLowerCase(), '').replace(node.defender['country']['name'].toLowerCase(), '');
            }

            //detect attacker/defender and set node
            if (selectTerrainMenu.getAttribute('player-id') === 'attack') {
                node.attacker['terrain'] = TERRAIN_MENU_LIST[terrain];
            } else {
                node.defender['terrain'] = TERRAIN_MENU_LIST[terrain];
            }
            this.closeMenu('select-terrain');
            this.currentNode.refactor();
            this.orient();
            calcDisplay.innerHTML = this.getInnerHTML(); // Update the display
            this.saveSession(); //save session data
        });

        //select unit menu
        const selectUnitMenu = document.getElementById('calc-plus-select-unit');
        selectUnitMenu.addEventListener('click', (event) => {
            //let valueChanges = {'a_towers': false, 'a_cities': false, 'funds': false, 'power': false, 'co': false, 'd_towers': false, 'd_cities': false};
            //detect unit
            const unit = event.target.closest('.calc-plus-unit-image').src.split('ani/')[1].split('.gif')[0].slice(2);
            //detect node
            const node = this.currentNode;
            //detect attacker/defender and set node
            if (selectUnitMenu.getAttribute('player-id') === 'attack') {
                node.attacker['unit'] = structuredClone(UNIT_LIST[unit]);
                node.attackerAmmo = node.attacker.unit.units_ammo;
            } else {
                node.defender['unit'] = structuredClone(UNIT_LIST[unit]);
                node.defenderAmmo = node.defender.unit.units_ammo;
            }
            this.closeMenu('select-unit');
            this.currentNode.refactor();
            this.orient();
            calcDisplay.innerHTML = this.getInnerHTML(); // Update the display
            this.saveSession(); //save session data
        });
    }
}

/////////////////////////////////////////////////////////////////////
// MAIN                                                            //
/////////////////////////////////////////////////////////////////////

//Add CSS
const link = document.createElement('link');
link.rel = 'stylesheet';
link.type = 'text/css';
link.href = browser.runtime.getURL('/scripts/calc_plus.css');
document.head.appendChild(link);

//Set Z_INDEX
const old_dc = document.getElementById('calculator');
if (old_dc) {
    const computedStyle = window.getComputedStyle(old_dc);
    Z_INDEX = parseInt(computedStyle.zIndex) - 1;
}

//Add calc plus button
const old_dc_button = document.querySelector('.calculator-toggle.game-tools-btn') || document.querySelector('.calculator-toggle.planner-calc-toggle');
if (old_dc_button) {
    const new_dc_button = `
    <div class="calculator-plus-toggle game-tools-btn" style="border-right: none;">
        <div class="game-tools-bg">
            <img src="` + browser.runtime.getURL('/images/new_calc.png') + `" style="display: block;">
        </div>
        <span class="game-tools-btn-text small_text">Damage Calculator +</span>
    </div>
    `;

    old_dc_button.insertAdjacentHTML('beforebegin', new_dc_button);

    //Add calculator
    let DCP = new DamageCalculator();

    //Add session load
    DCP.loadSession();

    //If old calc is opened, send dc+ to back
    old_dc_button.addEventListener('click', () => DCP.sendToBack());

    // Add event listener for new button
    const menuContainer = document.getElementById('map-controls-container');
    menuContainer.addEventListener('click', function (event) {
    // Check if the clicked element or its parent is the newly added button
    if (event.target.classList.contains('calculator-plus-toggle') || event.target.closest('.calculator-plus-toggle')) {
        // Handle the click event for the new button here
        DCP.toggleCalculator();
    }
    });
}