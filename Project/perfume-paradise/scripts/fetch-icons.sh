#!/bin/sh
# Downloads the exact icons from the Figma file into assets/icons.
# The Figma links expire after 7 days. If a download fails, ask for fresh links
# (re-run get_design_context on node 60:193) or export the icons from Figma by hand.
# Run from the project root:  sh scripts/fetch-icons.sh

cd "$(dirname "$0")/../assets/icons" || exit 1
B="https://www.figma.com/api/mcp/asset"

get() { curl -fsSL "$B/$2.svg" -o "$1.svg" && echo "ok  $1.svg" || echo "FAIL $1.svg"; }

get search              3341fe59-3ce5-4f37-bdc7-526a05b317b6
get shopping-bag        a6a1091e-79d9-4768-bfb8-878c237aec09
get user-round          0391cf78-fec8-4161-bd14-5d80029c52f3
get arrow-right-light   137ab1f8-5306-429d-9a77-05bd76ca90f9
get arrow-prev          5fdeb034-fc12-4864-a6ab-3f1755a4a7bc
get arrow-right-dark    84e9de20-e50a-45ed-8bd6-ca4a955f76e8
get assurance-delivery  a24de847-c246-42a3-98a1-b3409108e0f7
get assurance-returns   74d42612-37af-4aaa-afc6-5267e6e5d6d0
get assurance-secure    c77c9858-b3b3-411d-8ede-65224f49f92f
get instagram           a1e5d737-eae2-4f84-9f21-ffb1315951c7
get facebook            ee0f1681-9c47-43c7-9cfc-bdf71bfa980a
get linkedin            e4ab14e2-3329-4400-b026-0a1aab3f5ffd
get perfume-bottle      3abecb9d-fcf3-429e-a261-307d5fbf3d59
get tag                 71ad1e7f-5dbc-4f62-a2b4-766be16cfa61
get best-sellers        49f11647-4c98-45b8-94ef-84709942d44c
