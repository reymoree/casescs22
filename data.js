/* Real market data from market.csgo.com (RUB) + Steam CDN images
 * Prices & volume (listings) as of 2026-12-29
 * Source: https://market.csgo.com/ru/
 */
const RARITY = {"blue": {"name": "Mil-Spec", "weight": 55}, "purple": {"name": "Restricted", "weight": 25}, "pink": {"name": "Classified", "weight": 12}, "red": {"name": "Covert", "weight": 6}, "gold": {"name": "★ Rare", "weight": 2}};
const MARKET_SOURCE = "https://market.csgo.com/ru/";
const MARKET_UPDATED = "2026-12-29";
const CASES = [
  {
    "id": "starter",
    "name": "Стартовый кейс",
    "category": "serial",
    "price": 49,
    "emoji": "📦",
    "items": [
      {
        "name": "P250 | Sand Dune (Field-Tested)",
        "short": "P250 | Sand Dune",
        "price": 15,
        "volume": 800,
        "rarity": "blue",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLhzMOwwjFU0OGvZqBSLPmUBnPelesn5-RrSXDlwRhx5TjSwtmocCifPwQpDpshReBfsxPrk4DhNu3jshue1dy8VcXxuA",
        "chance": 21.74
      },
      {
        "name": "MP9 | Storm (Field-Tested)",
        "short": "MP9 | Storm",
        "price": 18,
        "volume": 600,
        "rarity": "blue",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8js_f7i1k_OaheqlrMv-dGlicyOl-pK8_S3zjxRh_5mmGn9epIymQPQBxDpQlFuUJ5xa6kt2yZLjkswLY2ooT02yg2WH9Y1dp",
        "chance": 21.74
      },
      {
        "name": "Glock-18 | Groundwater (Field-Tested)",
        "short": "Glock-18 | Groundwater",
        "price": 25,
        "volume": 500,
        "rarity": "blue",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1I4M2hZK17Jc-fB2CY1aBzseQ4GXG1lEwk4mWHmd39dC7BOwImD8F2QedeshjrkYKyML-z4Q3flcsbmqxtqryL",
        "chance": 21.74
      },
      {
        "name": "Glock-18 | Block-18 (Field-Tested)",
        "short": "Glock-18 | Block-18",
        "price": 32,
        "volume": 211,
        "rarity": "purple",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1Y-s2pZKtuK72fB3aFxP11te99cCW6khUz_TjVyompc3-QOFR2DJQkFOMJtBbqk9LlY-7n5QLZjtkTxCWqhixPv311o7FVIf8eASQ",
        "chance": 9.88
      },
      {
        "name": "M4A4 | Etch Lord (Field-Tested)",
        "short": "M4A4 | Etch Lord",
        "price": 33,
        "volume": 337,
        "rarity": "purple",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwipC0PaqeKV5H-WBDFicyOl-pK8xF3DjzR5_4zncnouhcSjGPQ8jA5B3ELFbuhPqloDkPrvjsgXY2t5N02yg2Rf5X8A9",
        "chance": 9.88
      },
      {
        "name": "USP-S | Jawbreaker (Field-Tested)",
        "short": "USP-S | Jawbreaker",
        "price": 285,
        "volume": 109,
        "rarity": "pink",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLkjYbf7itX6vytbbZSI-WsG3SA_v5kv-Z7SjqgnAsYvzSCkpu3cH2eZgcgD5cmTOQK5BftlobvY-zk4gCN2I4UyX-s3XhI7S4_supXA71lpPNCDDeLhA",
        "chance": 4.74
      },
      {
        "name": "M4A1-S | Black Lotus (Field-Tested)",
        "short": "M4A1-S | Black Lotus",
        "price": 343,
        "volume": 515,
        "rarity": "pink",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwjFS4_ega6F_H_GdMXWVxdF75OA4XBa_nBovp3PXyt2uJ32QaQciDZUhReUM5hLskdy2Pu_n4wLe2doXm3j-2i5A7X5i_a9cBuWkb97d",
        "chance": 4.74
      },
      {
        "name": "AK-47 | Redline (Field-Tested)",
        "short": "AK-47 | Redline",
        "price": 2290,
        "volume": 332,
        "rarity": "pink",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSI_-RHGavzedxuPUnFniykEtzsWWBzoyuIiifaAchDZUjTOZe4RC_w4buM-6z7wzbgokUyzK-0H08hRGDMA",
        "chance": 4.74
      },
      {
        "name": "★ Gut Knife | Safari Mesh (Field-Tested)",
        "short": "★ Gut Knife | Safari Mesh",
        "price": 3200,
        "volume": 45,
        "rarity": "gold",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c-uaRe7RSLfWABliEwOBJvOhuRz39wU12sWnczIyuI3mQbFAnD8RyTLVc4BHukIfmZbjq4Vba2IlMzyT43DQJsHjApBIhpw",
        "chance": 0.79
      }
    ]
  },
  {
    "id": "kilowatt",
    "name": "Кейс «Киловатт»",
    "category": "valve",
    "price": 39,
    "emoji": "⚡",
    "items": [
      {
        "name": "Glock-18 | Block-18 (Field-Tested)",
        "short": "Glock-18 | Block-18",
        "price": 32,
        "volume": 211,
        "rarity": "purple",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1Y-s2pZKtuK72fB3aFxP11te99cCW6khUz_TjVyompc3-QOFR2DJQkFOMJtBbqk9LlY-7n5QLZjtkTxCWqhixPv311o7FVIf8eASQ",
        "chance": 28.41
      },
      {
        "name": "M4A4 | Etch Lord (Field-Tested)",
        "short": "M4A4 | Etch Lord",
        "price": 33,
        "volume": 337,
        "rarity": "purple",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwipC0PaqeKV5H-WBDFicyOl-pK8xF3DjzR5_4zncnouhcSjGPQ8jA5B3ELFbuhPqloDkPrvjsgXY2t5N02yg2Rf5X8A9",
        "chance": 28.41
      },
      {
        "name": "USP-S | Jawbreaker (Field-Tested)",
        "short": "USP-S | Jawbreaker",
        "price": 285,
        "volume": 109,
        "rarity": "pink",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLkjYbf7itX6vytbbZSI-WsG3SA_v5kv-Z7SjqgnAsYvzSCkpu3cH2eZgcgD5cmTOQK5BftlobvY-zk4gCN2I4UyX-s3XhI7S4_supXA71lpPNCDDeLhA",
        "chance": 13.64
      },
      {
        "name": "M4A1-S | Black Lotus (Field-Tested)",
        "short": "M4A1-S | Black Lotus",
        "price": 343,
        "volume": 515,
        "rarity": "pink",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwjFS4_ega6F_H_GdMXWVxdF75OA4XBa_nBovp3PXyt2uJ32QaQciDZUhReUM5hLskdy2Pu_n4wLe2doXm3j-2i5A7X5i_a9cBuWkb97d",
        "chance": 13.64
      },
      {
        "name": "AWP | Chrome Cannon (Field-Tested)",
        "short": "AWP | Chrome Cannon",
        "price": 2199,
        "volume": 125,
        "rarity": "red",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk7uW-V6V-Kf2cGFidxOp_pewnF3nhxEt0sGnSzN76dH3GOg9xC8FyEORftRe-x9PuYurq71bW3d8UnjK-0H0YSTpMGQ",
        "chance": 6.82
      },
      {
        "name": "AK-47 | Inheritance (Field-Tested)",
        "short": "AK-47 | Inheritance",
        "price": 2810,
        "volume": 137,
        "rarity": "red",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSIeOaB2qf19F6ueZhW2e2wEt-t2jcytf6dymSO1JxA5oiRecLsRa5kIfkYr-241aLgotHz3-rkGoXuUp8oX57",
        "chance": 6.82
      },
      {
        "name": "★ Gut Knife | Doppler (Factory New)",
        "short": "★ Gut Knife | Doppler",
        "price": 9551,
        "volume": 103,
        "rarity": "gold",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c-uaRe7RSLfWABliEwOBJvOhuRz39wU12sWnczIyuI3mQbFAnD8RyTLVc4BHukIfmZbjq4Vba2IlMzyT43DQJsHjApBIhpw",
        "chance": 2.27
      }
    ]
  },
  {
    "id": "popular",
    "name": "Популярные скины",
    "category": "brand",
    "price": 299,
    "emoji": "🔥",
    "items": [
      {
        "name": "Glock-18 | Vogue (Field-Tested)",
        "short": "Glock-18 | Vogue",
        "price": 328,
        "volume": 99,
        "rarity": "pink",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1Y-s2pZKtuK72fB3aFxP11te99cCW6khUz_TjVyompc3-QOFR2DJQkFOMJtBbqk9LlY-7n5QLZjtkTxCWqhixPv311o7FVIf8eASQ",
        "chance": 13.95
      },
      {
        "name": "P250 | Asiimov (Field-Tested)",
        "short": "P250 | Asiimov",
        "price": 1057,
        "volume": 166,
        "rarity": "pink",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLhzMOwwjFU0OGvZqBSLPmUBnPelesn5-RrSXDlwRhx5TjSwtmocCifPwQpDpshReBfsxPrk4DhNu3jshue1dy8VcXxuA",
        "chance": 13.95
      },
      {
        "name": "AK-47 | Frontside Misty (Field-Tested)",
        "short": "AK-47 | Frontside Misty",
        "price": 1305,
        "volume": 86,
        "rarity": "pink",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSI_-RHGavzedxuPUnFniykEtzsWWBzoyuIiifaAchDZUjTOZe4RC_w4buM-6z7wzbgokUyzK-0H08hRGDMA",
        "chance": 13.95
      },
      {
        "name": "Glock-18 | Water Elemental (Field-Tested)",
        "short": "Glock-18 | Water Elemental",
        "price": 1670,
        "volume": 134,
        "rarity": "pink",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1Y-s2pZKtuK72fB3aFxP11te99cCW6khUz_TjVyompc3-QOFR2DJQkFOMJtBbqk9LlY-7n5QLZjtkTxCWqhixPv311o7FVIf8eASQ",
        "chance": 13.95
      },
      {
        "name": "AWP | Redline (Field-Tested)",
        "short": "AWP | Redline",
        "price": 3228,
        "volume": 72,
        "rarity": "pink",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk7uW-V6diIuKSMWuZxuZi_rUxHS3lzUwm5DjWy976dSiRagd1WJB1RLQP4RK-mtazM-3itQeL2INbjXKpw2eVIZ0",
        "chance": 13.95
      },
      {
        "name": "AK-47 | Redline (Field-Tested)",
        "short": "AK-47 | Redline",
        "price": 2290,
        "volume": 332,
        "rarity": "pink",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSI_-RHGavzedxuPUnFniykEtzsWWBzoyuIiifaAchDZUjTOZe4RC_w4buM-6z7wzbgokUyzK-0H08hRGDMA",
        "chance": 13.95
      },
      {
        "name": "Desert Eagle | Printstream (Field-Tested)",
        "short": "Desert Eagle | Printstream",
        "price": 3000,
        "volume": 467,
        "rarity": "red",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL1m5fn8Sdk7vORbqhsLfWAMWuZxuZi_uI_TX6wxxkjsG",
        "chance": 6.98
      },
      {
        "name": "AWP | Hyper Beast (Field-Tested)",
        "short": "AWP | Hyper Beast",
        "price": 2776,
        "volume": 33,
        "rarity": "red",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk7uW-V6V-Kf2cGFidxOp_pewnF3nhxEt0sGnSzN76dH3GOg9xC8FyEORftRe-x9PuYurq71bW3d8UnjK-0H0YSTpMGQ",
        "chance": 6.98
      },
      {
        "name": "★ Flip Knife | Urban Masked (Field-Tested)",
        "short": "★ Flip Knife | Urban Masked",
        "price": 4800,
        "volume": 38,
        "rarity": "gold",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d4_u-V7d9H-SSHmKv1Px0se9WQyC0nQlp5DnWw46pIy2SOwBxW5VwFOcP5hC4x92zM-6ztVbYjtoTmST_iSNA6DErvbgg2ar9PQ",
        "chance": 2.33
      }
    ]
  },
  {
    "id": "premium",
    "name": "Премиум кейс",
    "category": "brand",
    "price": 1499,
    "emoji": "💎",
    "items": [
      {
        "name": "AK-47 | Asiimov (Field-Tested)",
        "short": "AK-47 | Asiimov",
        "price": 3460,
        "volume": 198,
        "rarity": "red",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSIeOaB2qf19F6ueZhW2e2wEt-t2jcytf6dymSO1JxA5oiRecLsRa5kIfkYr-241aLgotHz3-rkGoXuUp8oX57",
        "chance": 15.0
      },
      {
        "name": "AK-47 | Neon Rider (Field-Tested)",
        "short": "AK-47 | Neon Rider",
        "price": 3440,
        "volume": 79,
        "rarity": "red",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSIeOaB2qf19F6ueZhW2e2wEt-t2jcytf6dymSO1JxA5oiRecLsRa5kIfkYr-241aLgotHz3-rkGoXuUp8oX57",
        "chance": 15.0
      },
      {
        "name": "AWP | Neo-Noir (Field-Tested)",
        "short": "AWP | Neo-Noir",
        "price": 3553,
        "volume": 87,
        "rarity": "red",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk7uW-V6V-Kf2cGFidxOp_pewnF3nhxEt0sGnSzN76dH3GOg9xC8FyEORftRe-x9PuYurq71bW3d8UnjK-0H0YSTpMGQ",
        "chance": 15.0
      },
      {
        "name": "M4A1-S | Player Two (Field-Tested)",
        "short": "M4A1-S | Player Two",
        "price": 4427,
        "volume": 63,
        "rarity": "red",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwjFS4_ega6F_H_GdMXWVxdF75OA4XBa_nBovp3PXyt2uJ32QaQciDZUhReUM5hLskdy2Pu_n4wLe2doXm3j-2i5A7X5i_a9cBuWkb97d",
        "chance": 15.0
      },
      {
        "name": "USP-S | Kill Confirmed (Field-Tested)",
        "short": "USP-S | Kill Confirmed",
        "price": 5789,
        "volume": 74,
        "rarity": "red",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLkjYbf7itX6vytbbZSI-WsG3SA_uV_vO1WTCa9kxQ1vjiBpYPwJiPTcFB2Xpp5TO5cskG9lYCxZu_jsVCL3o4Xnij23ClO5ik9tegFA_It8qHJz1aWe-uc160",
        "chance": 15.0
      },
      {
        "name": "AK-47 | Vulcan (Field-Tested)",
        "short": "AK-47 | Vulcan",
        "price": 13420,
        "volume": 97,
        "rarity": "red",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSMuWRDGKC_uJ_t-l9AXCxxEh14zjTztivci2ePQZ2W8NzTecD4BKwloLiYeqxtAOIj9gUyyngznQeF7I6QE8",
        "chance": 15.0
      },
      {
        "name": "★ Bayonet | Doppler (Factory New)",
        "short": "★ Bayonet | Doppler",
        "price": 27895,
        "volume": 156,
        "rarity": "gold",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c-uaRe7RSLfWABliEwOBJvOhuRz39wU12sWnczIyuI3mQbFAnD8RyTLVc4BHukIfmZbjq4Vba2IlMzyT43DQJsHjApBIhpw",
        "chance": 5.0
      },
      {
        "name": "★ Karambit | Blue Steel (Field-Tested)",
        "short": "★ Karambit | Blue Steel",
        "price": 18500,
        "volume": 55,
        "rarity": "gold",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Q7uCvZaZkNM-SH1iSzftztN5lRi67gVNw4D_WytioJX2WO1AmCpJ5Qu9Z4EK-wYLjMOzm4gKMjt9BnC732i9M8G81tP_ecAuH",
        "chance": 5.0
      }
    ]
  },
  {
    "id": "knife",
    "name": "Ножевой кейс",
    "category": "knife",
    "price": 4999,
    "emoji": "🗡️",
    "items": [
      {
        "name": "★ Gut Knife | Doppler (Factory New)",
        "short": "★ Gut Knife | Doppler",
        "price": 9551,
        "volume": 103,
        "rarity": "gold",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c-uaRe7RSLfWABliEwOBJvOhuRz39wU12sWnczIyuI3mQbFAnD8RyTLVc4BHukIfmZbjq4Vba2IlMzyT43DQJsHjApBIhpw",
        "chance": 14.29
      },
      {
        "name": "★ Shadow Daggers | Doppler (Factory New)",
        "short": "★ Shadow Daggers | Doppler",
        "price": 9750,
        "volume": 98,
        "rarity": "gold",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c-uaRe7RSLfWABliEwOBJvOhuRz39wU12sWnczIyuI3mQbFAnD8RyTLVc4BHukIfmZbjq4Vba2IlMzyT43DQJsHjApBIhpw",
        "chance": 14.29
      },
      {
        "name": "★ Huntsman Knife | Doppler (Factory New)",
        "short": "★ Huntsman Knife | Doppler",
        "price": 21000,
        "volume": 79,
        "rarity": "gold",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c-uaRe7RSLfWABliEwOBJvOhuRz39wU12sWnczIyuI3mQbFAnD8RyTLVc4BHukIfmZbjq4Vba2IlMzyT43DQJsHjApBIhpw",
        "chance": 14.29
      },
      {
        "name": "★ Flip Knife | Doppler (Factory New)",
        "short": "★ Flip Knife | Doppler",
        "price": 25877,
        "volume": 110,
        "rarity": "gold",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d4_u-V7d9H-SSHmKv1Px0se9WQyC0nQlp5DnWw46pIy2SOwBxW5VwFOcP5hC4x92zM-6ztVbYjtoTmST_iSNA6DErvbgg2ar9PQ",
        "chance": 14.29
      },
      {
        "name": "★ Bayonet | Doppler (Factory New)",
        "short": "★ Bayonet | Doppler",
        "price": 27895,
        "volume": 156,
        "rarity": "gold",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c-uaRe7RSLfWABliEwOBJvOhuRz39wU12sWnczIyuI3mQbFAnD8RyTLVc4BHukIfmZbjq4Vba2IlMzyT43DQJsHjApBIhpw",
        "chance": 14.29
      },
      {
        "name": "★ Karambit | Doppler (Factory New)",
        "short": "★ Karambit | Doppler",
        "price": 95000,
        "volume": 68,
        "rarity": "gold",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Q7uCvZaZkNM-SH1iSzftztN5lRi67gVNw4D_WytioJX2WO1AmCpJ5Qu9Z4EK-wYLjMOzm4gKMjt9BnC732i9M8G81tP_ecAuH",
        "chance": 14.29
      },
      {
        "name": "★ Butterfly Knife | Fade (Factory New)",
        "short": "★ Butterfly Knife | Fade",
        "price": 180000,
        "volume": 30,
        "rarity": "gold",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d4_u-V7d9H-SSHmKv1Px0se9WQyC0nQlp5DnWw46pIy2SOwBxW5VwFOcP5hC4x92zM-6ztVbYjtoTmST_iSNA6DErvbgg2ar9PQ",
        "chance": 14.29
      }
    ]
  },
  {
    "id": "legend",
    "name": "Легендарный",
    "category": "brand",
    "price": 9999,
    "emoji": "👑",
    "items": [
      {
        "name": "Desert Eagle | Blaze (Factory New)",
        "short": "Desert Eagle | Blaze",
        "price": 55296,
        "volume": 40,
        "rarity": "purple",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL1m5fn8Sdk7vORbqhsLfWAMWuZxuZi_uI_TX6wxxkjsG",
        "chance": 23.15
      },
      {
        "name": "MP9 | Hot Rod (Factory New)",
        "short": "MP9 | Hot Rod",
        "price": 29010,
        "volume": 33,
        "rarity": "blue",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8js_f7i1k_OaheqlrMv-dGlicyOl-pK8_S3zjxRh_5mmGn9epIymQPQBxDpQlFuUJ5xa6kt2yZLjkswLY2ooT02yg2WH9Y1dp",
        "chance": 50.93
      },
      {
        "name": "M4A1-S | Hot Rod (Factory New)",
        "short": "M4A1-S | Hot Rod",
        "price": 149754,
        "volume": 11,
        "rarity": "pink",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwjFS4_ega6F_H_GdMXWVxdF75OA4XBa_nBovp3PXyt2uJ32QaQciDZUhReUM5hLskdy2Pu_n4wLe2doXm3j-2i5A7X5i_a9cBuWkb97d",
        "chance": 11.11
      },
      {
        "name": "★ Karambit | Doppler (Factory New)",
        "short": "★ Karambit | Doppler",
        "price": 95000,
        "volume": 68,
        "rarity": "gold",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Q7uCvZaZkNM-SH1iSzftztN5lRi67gVNw4D_WytioJX2WO1AmCpJ5Qu9Z4EK-wYLjMOzm4gKMjt9BnC732i9M8G81tP_ecAuH",
        "chance": 1.85
      },
      {
        "name": "★ Butterfly Knife | Fade (Factory New)",
        "short": "★ Butterfly Knife | Fade",
        "price": 180000,
        "volume": 30,
        "rarity": "gold",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d4_u-V7d9H-SSHmKv1Px0se9WQyC0nQlp5DnWw46pIy2SOwBxW5VwFOcP5hC4x92zM-6ztVbYjtoTmST_iSNA6DErvbgg2ar9PQ",
        "chance": 1.85
      },
      {
        "name": "M4A4 | Howl (Field-Tested)",
        "short": "M4A4 | Howl",
        "price": 365000,
        "volume": 15,
        "rarity": "red",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwipC0PaqeKV5H-WBDFicyOl-pK8xF3DjzR5_4zncnouhcSjGPQ8jA5B3ELFbuhPqloDkPrvjsgXY2t5N02yg2Rf5X8A9",
        "chance": 5.56
      },
      {
        "name": "AWP | Dragon Lore (Factory New)",
        "short": "AWP | Dragon Lore",
        "price": 920989,
        "volume": 13,
        "rarity": "red",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk7uW-V6V-Kf2cGFidxOp_pewnF3nhxEt0sGnSzN76dH3GOg9xC8FyEORftRe-x9PuYurq71bW3d8UnjK-0H0YSTpMGQ",
        "chance": 5.56
      }
    ]
  },
  {
    "id": "bonus",
    "name": "Бонусный кейс",
    "category": "bonus",
    "price": 20,
    "emoji": "🎁",
    "items": [
      {
        "name": "P250 | Sand Dune (Field-Tested)",
        "short": "P250 | Sand Dune",
        "price": 15,
        "volume": 800,
        "rarity": "blue",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLhzMOwwjFU0OGvZqBSLPmUBnPelesn5-RrSXDlwRhx5TjSwtmocCifPwQpDpshReBfsxPrk4DhNu3jshue1dy8VcXxuA",
        "chance": 22.73
      },
      {
        "name": "MP9 | Storm (Field-Tested)",
        "short": "MP9 | Storm",
        "price": 18,
        "volume": 600,
        "rarity": "blue",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8js_f7i1k_OaheqlrMv-dGlicyOl-pK8_S3zjxRh_5mmGn9epIymQPQBxDpQlFuUJ5xa6kt2yZLjkswLY2ooT02yg2WH9Y1dp",
        "chance": 22.73
      },
      {
        "name": "Glock-18 | Groundwater (Field-Tested)",
        "short": "Glock-18 | Groundwater",
        "price": 25,
        "volume": 500,
        "rarity": "blue",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1I4M2hZK17Jc-fB2CY1aBzseQ4GXG1lEwk4mWHmd39dC7BOwImD8F2QedeshjrkYKyML-z4Q3flcsbmqxtqryL",
        "chance": 22.73
      },
      {
        "name": "Glock-18 | Block-18 (Field-Tested)",
        "short": "Glock-18 | Block-18",
        "price": 32,
        "volume": 211,
        "rarity": "purple",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1Y-s2pZKtuK72fB3aFxP11te99cCW6khUz_TjVyompc3-QOFR2DJQkFOMJtBbqk9LlY-7n5QLZjtkTxCWqhixPv311o7FVIf8eASQ",
        "chance": 10.33
      },
      {
        "name": "M4A4 | Etch Lord (Field-Tested)",
        "short": "M4A4 | Etch Lord",
        "price": 33,
        "volume": 337,
        "rarity": "purple",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwipC0PaqeKV5H-WBDFicyOl-pK8xF3DjzR5_4zncnouhcSjGPQ8jA5B3ELFbuhPqloDkPrvjsgXY2t5N02yg2Rf5X8A9",
        "chance": 10.33
      },
      {
        "name": "Five-SeveN | Case Hardened (Field-Tested)",
        "short": "Five-SeveN | Case Hardened",
        "price": 899,
        "volume": 44,
        "rarity": "purple",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLhzMOwwjFU0OGvZqBSLPmUBnPelesn5-RrSXDlwRhx5TjSwtmocCifPwQpDpshReBfsxPrk4DhNu3jshue1dy8VcXxuA",
        "chance": 10.33
      },
      {
        "name": "★ Gut Knife | Safari Mesh (Field-Tested)",
        "short": "★ Gut Knife | Safari Mesh",
        "price": 3200,
        "volume": 45,
        "rarity": "gold",
        "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c-uaRe7RSLfWABliEwOBJvOhuRz39wU12sWnczIyuI3mQbFAnD8RyTLVc4BHukIfmZbjq4Vba2IlMzyT43DQJsHjApBIhpw",
        "chance": 0.83
      }
    ]
  }
];
const UPGRADE_TARGETS = [
  {
    "name": "AK-47 | Redline (Field-Tested)",
    "short": "AK-47 | Redline",
    "price": 2290,
    "volume": 332,
    "rarity": "pink",
    "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSI_-RHGavzedxuPUnFniykEtzsWWBzoyuIiifaAchDZUjTOZe4RC_w4buM-6z7wzbgokUyzK-0H08hRGDMA"
  },
  {
    "name": "AWP | Redline (Field-Tested)",
    "short": "AWP | Redline",
    "price": 3228,
    "volume": 72,
    "rarity": "pink",
    "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk7uW-V6diIuKSMWuZxuZi_rUxHS3lzUwm5DjWy976dSiRagd1WJB1RLQP4RK-mtazM-3itQeL2INbjXKpw2eVIZ0"
  },
  {
    "name": "AK-47 | Asiimov (Field-Tested)",
    "short": "AK-47 | Asiimov",
    "price": 3460,
    "volume": 198,
    "rarity": "red",
    "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSIeOaB2qf19F6ueZhW2e2wEt-t2jcytf6dymSO1JxA5oiRecLsRa5kIfkYr-241aLgotHz3-rkGoXuUp8oX57"
  },
  {
    "name": "Desert Eagle | Printstream (Field-Tested)",
    "short": "Desert Eagle | Printstream",
    "price": 3000,
    "volume": 467,
    "rarity": "red",
    "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL1m5fn8Sdk7vORbqhsLfWAMWuZxuZi_uI_TX6wxxkjsG"
  },
  {
    "name": "AWP | Hyper Beast (Field-Tested)",
    "short": "AWP | Hyper Beast",
    "price": 2776,
    "volume": 33,
    "rarity": "red",
    "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk7uW-V6V-Kf2cGFidxOp_pewnF3nhxEt0sGnSzN76dH3GOg9xC8FyEORftRe-x9PuYurq71bW3d8UnjK-0H0YSTpMGQ"
  },
  {
    "name": "USP-S | Kill Confirmed (Field-Tested)",
    "short": "USP-S | Kill Confirmed",
    "price": 5789,
    "volume": 74,
    "rarity": "red",
    "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLkjYbf7itX6vytbbZSI-WsG3SA_uV_vO1WTCa9kxQ1vjiBpYPwJiPTcFB2Xpp5TO5cskG9lYCxZu_jsVCL3o4Xnij23ClO5ik9tegFA_It8qHJz1aWe-uc160"
  },
  {
    "name": "AK-47 | Vulcan (Field-Tested)",
    "short": "AK-47 | Vulcan",
    "price": 13420,
    "volume": 97,
    "rarity": "red",
    "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSMuWRDGKC_uJ_t-l9AXCxxEh14zjTztivci2ePQZ2W8NzTecD4BKwloLiYeqxtAOIj9gUyyngznQeF7I6QE8"
  },
  {
    "name": "★ Gut Knife | Doppler (Factory New)",
    "short": "★ Gut Knife | Doppler",
    "price": 9551,
    "volume": 103,
    "rarity": "gold",
    "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c-uaRe7RSLfWABliEwOBJvOhuRz39wU12sWnczIyuI3mQbFAnD8RyTLVc4BHukIfmZbjq4Vba2IlMzyT43DQJsHjApBIhpw"
  },
  {
    "name": "★ Bayonet | Doppler (Factory New)",
    "short": "★ Bayonet | Doppler",
    "price": 27895,
    "volume": 156,
    "rarity": "gold",
    "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c-uaRe7RSLfWABliEwOBJvOhuRz39wU12sWnczIyuI3mQbFAnD8RyTLVc4BHukIfmZbjq4Vba2IlMzyT43DQJsHjApBIhpw"
  },
  {
    "name": "★ Flip Knife | Doppler (Factory New)",
    "short": "★ Flip Knife | Doppler",
    "price": 25877,
    "volume": 110,
    "rarity": "gold",
    "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d4_u-V7d9H-SSHmKv1Px0se9WQyC0nQlp5DnWw46pIy2SOwBxW5VwFOcP5hC4x92zM-6ztVbYjtoTmST_iSNA6DErvbgg2ar9PQ"
  },
  {
    "name": "★ Karambit | Doppler (Factory New)",
    "short": "★ Karambit | Doppler",
    "price": 95000,
    "volume": 68,
    "rarity": "gold",
    "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Q7uCvZaZkNM-SH1iSzftztN5lRi67gVNw4D_WytioJX2WO1AmCpJ5Qu9Z4EK-wYLjMOzm4gKMjt9BnC732i9M8G81tP_ecAuH"
  },
  {
    "name": "★ Butterfly Knife | Fade (Factory New)",
    "short": "★ Butterfly Knife | Fade",
    "price": 180000,
    "volume": 30,
    "rarity": "gold",
    "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d4_u-V7d9H-SSHmKv1Px0se9WQyC0nQlp5DnWw46pIy2SOwBxW5VwFOcP5hC4x92zM-6ztVbYjtoTmST_iSNA6DErvbgg2ar9PQ"
  },
  {
    "name": "M4A4 | Howl (Field-Tested)",
    "short": "M4A4 | Howl",
    "price": 365000,
    "volume": 15,
    "rarity": "red",
    "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwipC0PaqeKV5H-WBDFicyOl-pK8xF3DjzR5_4zncnouhcSjGPQ8jA5B3ELFbuhPqloDkPrvjsgXY2t5N02yg2Rf5X8A9"
  },
  {
    "name": "AWP | Dragon Lore (Factory New)",
    "short": "AWP | Dragon Lore",
    "price": 920989,
    "volume": 13,
    "rarity": "red",
    "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk7uW-V6V-Kf2cGFidxOp_pewnF3nhxEt0sGnSzN76dH3GOg9xC8FyEORftRe-x9PuYurq71bW3d8UnjK-0H0YSTpMGQ"
  },
  {
    "name": "M4A1-S | Hot Rod (Factory New)",
    "short": "M4A1-S | Hot Rod",
    "price": 149754,
    "volume": 11,
    "rarity": "pink",
    "image": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwjFS4_ega6F_H_GdMXWVxdF75OA4XBa_nBovp3PXyt2uJ32QaQciDZUhReUM5hLskdy2Pu_n4wLe2doXm3j-2i5A7X5i_a9cBuWkb97d"
  }
];
