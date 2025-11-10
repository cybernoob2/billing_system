# Billing System

## Internet Billing System (React)
A responsive web app built with React.js that simulates an Internet Service Provider’s billing system.
It allows admins or users to calculate monthly bills based on data usage, plan type, and discounts.

## Features
## Core Features

  1. Bill Calculation – Computes total charges based on:
     i. Data used (GB)
     ii. Selected plan (e.g. Basic, Standard, Premium)
     iii. Extra usage beyond plan limit
  2. Customer Management – Add, edit, and remove users.
  3. Discounts and Taxes – Apply discounts or add VAT.
  4. Billing Summary – Displays breakdown of charges in a clean UI.
  5. Dynamic Updates – Real-time bill recalculations using React state.
  6. Persistent Data – Optionally store customer data in localStorage.

## How It Will Work
1. User Input:
    The user enters their:
      Name
      Plan (Basic, Standard, Premium)
      Data used (in GB)

2. Calculation Logic:
  The system computes:

    const extraUsage = Math.max(0, usedData - planLimit);
    const extraCharge = extraUsage * extraRate;
    const total = basePrice + extraCharge + tax - discount;

3. Output:
  Displays the final amount with a breakdown:
    Plan name
    Data used
    Extra charges
    Total payable


## Possible Future Features

 Login system (admin & customer roles)
 Optional LocalStorage (Saves billing records so they persist on page reload.)
 PDF bill generation
 Backend integration (Node.js / Firebase)
 Usage charts (using Recharts.js)
 Dark/Light theme toggle
 Multi-currency support

 
