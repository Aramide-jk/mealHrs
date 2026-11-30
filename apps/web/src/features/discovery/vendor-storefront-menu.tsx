"use client";

import type { DeliveryEligibility, MealDrop, Vendor } from "@mealhrs/domain";
import type { MealListing } from "@mealhrs/contracts";
import Image from "next/image";
import Link from "next/link";
import { Status } from "@/components/ui/status";
import { isCutoffPassed } from "@/features/meal-drops/effective-availability";
import { MealCard } from "./meal-card";
import styles from "./vendor-storefront-profile.module.css";

export function VendorStorefrontMenu({ eligibility, initialDrops, initialMenu, mode, now, vendor }: Readonly<{ eligibility: DeliveryEligibility; initialDrops: readonly MealDrop[]; initialMenu: readonly MealListing[]; mode: "menu" | "preorders"; now: string; vendor: Vendor }>) {
  const immediateMenu = initialMenu.filter(({ offer }) => offer.orderingMode === "immediate");
  if (mode === "menu") return <section><div className={styles.contentHead}><h2>Menu</h2><span>{immediateMenu.length} meals</span></div><div className={styles.menuGrid}>{immediateMenu.map(({ dish, offer }) => <MealCard key={offer.id} dish={dish} offer={offer} vendor={vendor} now={now} />)}</div>{eligibility.status !== "eligible" ? <p className={styles.note}>{eligibility.reason}</p> : null}</section>;
  return <section><div className={styles.contentHead}><h2>Pre-orders</h2><span>{initialDrops.length} batches</span></div><div className={styles.dropList}>{initialDrops.map((drop) => { const open = !isCutoffPassed(drop.cutoffAt, now) && drop.status === "open"; return <Link className={styles.drop} href={`/drops/${drop.id}`} key={drop.id}><Image src={drop.imageUrl} alt={drop.name} width={160} height={112}/><span><b>{drop.name}</b><small>{drop.fulfillmentDate} · {drop.fulfillmentWindow}</small><Status tone={open ? "warning" : "neutral"}>{open ? "Pre-order" : "Closed"}</Status></span></Link>; })}</div></section>;
}
