import {
  SubscriberArgs,
  type SubscriberConfig,
} from "@medusajs/framework"

// subscriber function
export default async function productCreateHandler({event, container}: SubscriberArgs<{ id: string }>) {
  console.log(`#### Cart ${event.data.id} changed! ####`);
}

// subscriber config
export const config: SubscriberConfig = {
  event: ["cart.updated"],
}
