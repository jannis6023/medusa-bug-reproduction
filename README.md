# Reproduction for MedusaJS Issue
This repository contains a minimal reproduction of an issue encountered with MedusaJS.

## Description
Removing an Item from the cart does *not* trigger the `cart.updated` event as expected.

## Frontend
I reproduced this problem by connecting the default medusa-next frontend example to the API of this instance.
