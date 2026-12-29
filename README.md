# Expense tracker

A small React app for keeping track of money in and money out. I built it in July 2020, while learning React at a bootcamp.

**[Open the live demo](http://exptrackerimran.surge.sh/)**

## What it does

- Adds a transaction with a description and an amount
- Counts a positive amount as income and a negative one as an expense
- Updates the balance, income and expense totals straight away
- Deletes a transaction

It starts with three sample transactions. Nothing is saved, so reloading the page resets it.

## How it works

The transactions live in one React context, and a reducer handles adding and deleting them.

| File | What it holds |
|---|---|
| `src/Tcontext.js` | The context, the sample transactions, and the add and delete actions |
| `src/Treducer.js` | The reducer |
| `src/child.js` | The screen: totals, history and form |
| `src/App.test.js` | Tests for the totals, adding and deleting |

## Run it

It uses Create React App 3, which was made for Node 12 to 16.

```
yarn install
yarn start
yarn test
```
