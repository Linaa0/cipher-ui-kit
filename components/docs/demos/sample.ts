// Sample data shared by the Cipher demos. Fictional people and records.
import type { Attestation } from "@/components/cipher/ProofPanel";
import type { SealState } from "@/components/seal/geometry";

export const HASH = "0x7f3a9c2e41d8b05f6a17e91c3b2d4a6e5f8c0e19c21";

export const ATTESTATIONS: Attestation[] = [
  { id: "a4", action: "Title verified", actor: "Cipher registry check", method: "Registry match and ledger anchor", when: "11 Dec 2026, 21:04", state: "verified", hash: HASH, signature: "ed25519:4Jq9…b7Xw2mZpR1sT8vN3kL6yH0cF5dA9eG2uQ7oI4" },
  { id: "a3", action: "Transfer registered", actor: "Gasabo land office", method: "In person, national IDs of both parties", when: "14 Mar 2019, 10:22", state: "verified", hash: "0x2b91d4e07c6a35f18e0b9a4c7d2e6f1a3b5c8d9e0a17" },
  { id: "a2", action: "Survey plan attached", actor: "Eric Habimana, licensed surveyor", method: "Signed survey, 4 boundary points", when: "2 Mar 2019, 15:40", state: "verified", hash: "0x9c0e5a7b3d1f2468ace0b1d3f5a7c9e2b4d6f8a0c3e5" },
  { id: "a1", action: "First registration", actor: "National land registry", method: "Systematic land registration", when: "8 Jun 2012, 09:00", state: "verified" },
];

export interface LandRow {
  upi: string;
  owner: string;
  district: string;
  area: number;
  state: SealState;
  checked: string;
  hash: string;
}

const OWNERS = ["Jean Mukamana", "Eric Habimana", "Aline Uwase", "Claude Niyonzima", "Diane Ingabire", "Patrick Nshimiyimana", "Grace Mukeshimana", "Olivier Mugisha", "Sandrine Uwimana", "Emmanuel Habyarimana"];
const DISTRICTS = ["Gasabo", "Kicukiro", "Nyarugenge", "Bugesera", "Musanze", "Huye", "Rubavu", "Rwamagana"];
const STATES: SealState[] = ["verified", "verified", "verified", "verified", "pending", "verified", "disputed", "verified", "expired", "revoked", "unverified"];

/** Deterministic rows so screenshots stay stable. */
export function makeRows(n: number): LandRow[] {
  let x = 2463534242;
  const r = () => {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    return (x >>> 0) / 0xffffffff;
  };
  return Array.from({ length: n }, (_, i) => {
    const a = 1 + Math.floor(r() * 5);
    const b = String(1 + Math.floor(r() * 9)).padStart(2, "0");
    const c = String(1 + Math.floor(r() * 9)).padStart(2, "0");
    const d = String(1 + Math.floor(r() * 9)).padStart(2, "0");
    const day = 1 + Math.floor(r() * 28);
    return {
      upi: `${a}/${b}/${c}/${d}/${1000 + i}`,
      owner: OWNERS[Math.floor(r() * OWNERS.length)],
      district: DISTRICTS[Math.floor(r() * DISTRICTS.length)],
      area: 180 + Math.floor(r() * 2400),
      state: STATES[Math.floor(r() * STATES.length)],
      checked: `2026-11-${String(day).padStart(2, "0")}`,
      hash: `0x${Math.floor(r() * 0xffffffff).toString(16).padStart(8, "0")}${(i * 2654435761 >>> 0).toString(16).padStart(8, "0")}${Math.floor(r() * 0xffffff).toString(16)}`,
    };
  });
}

export const PARCEL: [number, number][] = [
  [10, 12], [42, 8], [46, 38], [14, 42],
];
export const NEIGHBOURS: [number, number][][] = [
  [[-14, 14], [10, 12], [14, 42], [-12, 40]],
  [[42, 8], [70, 4], [74, 34], [46, 38]],
  [[10, 12], [42, 8], [40, -16], [8, -12]],
  [[14, 42], [46, 38], [48, 64], [16, 66]],
  [[46, 38], [74, 34], [76, 62], [48, 64]],
];
export const CORNERS = ["30.1131° E 1.9440° S", "30.1134° E 1.9439° S", "30.1135° E 1.9442° S", "30.1132° E 1.9443° S"];
