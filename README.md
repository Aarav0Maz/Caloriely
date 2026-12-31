<div align="center">

# Caloriely

**Photograph your food. See the calories, and what they do to your body.**

![Android 8+](https://img.shields.io/badge/Android-8%2B-1f6f4a?style=flat-square&logo=android&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-no%20framework-121311?style=flat-square&logo=javascript&logoColor=white)
![Dependencies](https://img.shields.io/badge/dependencies-0-1f6f4a?style=flat-square)
![Release](https://img.shields.io/badge/release-2%20of%2017-c98200?style=flat-square)

<img src="docs/images/setup-and-photo.png" alt="Setup, camera and photo result screens" width="100%">

<img src="docs/images/daily-screens.png" alt="Today, Health, Body and Insights screens" width="100%">

</div>

Caloriely is an Android app for people who want to know what a meal means for them, not only its number. It sets a daily calorie target, tells you whether your weight is healthy or at risk, and checks every meal against conditions such as Crohn's disease, colitis, IBS, coeliac disease and diabetes.

## What it does

- **Count from a photo.** Google Gemini lists each food on the plate, and you fix anything it got wrong.
- **Warn before it hurts.** Meals are checked against your conditions, allergies and personal avoid list. During a flare the checks get stricter.
- **Find your triggers.** A 20-second daily check-in is compared with what you ate, so patterns can show.
- **Watch your weight safely.** Healthy and at-risk ranges, and an alert for weight loss you did not plan. Calories are never cut for teens, in pregnancy or below a healthy weight.
- **Share with your doctor.** One tap makes a 30-day report.
- **Stay private.** The diary stays on the phone. There is no account and no server.

## Release progress

The app is built, and I am publishing it here in pieces, one a day. Each piece works and is tested by itself.

- [x] Daily calorie target
- [x] Look and setup
- [ ] Food list
- [ ] Food diary
- [ ] Conditions and allergies
- [ ] Camera
- [ ] Calories from a photo
- [ ] Water
- [ ] Daily check-in
- [ ] Healthy or at-risk weight
- [ ] Trigger finder
- [ ] Insights
- [ ] Medicines and doctor report
- [ ] Settings and backups
- [ ] Meal ideas
- [ ] Android app
- [ ] Reminders

## Try it

You need [Node.js](https://nodejs.org) 22 or newer. There is nothing to install.

```sh
git clone https://github.com/Aarav0Maz/Caloriely.git
cd Caloriely
npm start      # opens the app at http://localhost:8123
npm test       # runs the tests
```

## How it is made

| Folder | What is in it |
| --- | --- |
| `app/logic` | The maths: targets, food data and health rules. No screen code, so it runs in tests. |
| `app/ui` | The dial, buttons, sheets and tab bar that every screen shares. |
| `app/screens` | One file for each feature. |
| `test` | Tests for the logic. |

## Please note

Calories from photos are estimates. Caloriely spots patterns; it does not diagnose, and it cannot replace a doctor.
