export interface FaqItem {
  id: string;
  question: string;
  answer: string[];
}

export interface FaqCategory {
  id: string;
  title: string;
  items: FaqItem[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    items: [
      {
        id: 'what-is-wakeup',
        question: 'What is WakeUp?',
        answer: [
          'WakeUp is an Android alarm and productivity application built to help you wake up reliably and start your day on schedule.',
          'Along with standard alarms, WakeUp includes interactive WakeUp Missions (such as Math, Number Puzzle, Step, and Shake challenges) that encourage you to engage your mind or body before the alarm turns off. All alarms and preferences are stored locally on your device with no account or login required.',
        ],
      },
      {
        id: 'create-first-alarm',
        question: 'How do I create my first alarm?',
        answer: [
          'Open the WakeUp app and tap the "+" (Add Alarm) button on the main alarms screen.',
          'Choose your desired time, select repeat days or a specific date if needed, pick your alarm sound and snooze preference, and optionally attach a WakeUp Mission. Tap Save to schedule the alarm.',
        ],
      },
      {
        id: 'edit-or-delete-alarm',
        question: 'How do I edit or delete an alarm?',
        answer: [
          'To edit an alarm, tap on the alarm card in your alarm list to open its configuration screen, make your changes, and tap Save.',
          'To temporarily turn an alarm off without deleting it, use the toggle switch on the alarm card. To permanently remove an alarm, open the alarm editor and tap Delete (or use the delete option on the alarm card).',
        ],
      },
      {
        id: 'alarm-specific-date',
        question: 'How do I set an alarm for a specific date?',
        answer: [
          'When creating or editing an alarm, look for the date or schedule selector instead of choosing weekly repeat days.',
          'Pick the exact calendar date you want the alarm to ring on and save your changes. One-time date alarms will trigger on that specific day.',
        ],
      },
    ],
  },
  {
    id: 'alarms',
    title: 'Alarms',
    items: [
      {
        id: 'alarm-not-ringing',
        question: 'Why is my alarm not ringing?',
        answer: [
          'Most missed alarms on Android are caused by system permissions or aggressive battery-saving settings. Please check the following:',
          '1. Ensure WakeUp has permission to schedule Exact Alarms and display Notifications in Android Settings.',
          '2. Exclude WakeUp from battery optimization (set Battery usage to "Unrestricted") so your phone does not pause the app overnight.',
          '3. Confirm your device alarm volume is turned up and that Do Not Disturb is not blocking alarm sounds.',
        ],
      },
      {
        id: 'change-alarm-sound',
        question: 'How do I change my alarm sound?',
        answer: [
          'Open an existing alarm (or create a new one) and tap the Sound / Ringtone option.',
          'You can choose from the built-in alarm tones or pick a supported audio file from your device if prompted for media access. Save the alarm to apply the new sound.',
        ],
      },
      {
        id: 'how-snooze-works',
        question: 'How does snooze work?',
        answer: [
          'When an alarm rings, tapping Snooze silences the alarm temporarily and schedules it to ring again after your configured snooze duration.',
          'You can adjust the snooze interval (or disable snooze) inside each alarm\'s settings screen.',
        ],
      },
      {
        id: 'multiple-alarms',
        question: 'Can I create multiple alarms?',
        answer: [
          'Yes. You can create multiple alarms for different times, weekdays, weekends, or specific dates, and toggle each one on or off independently.',
        ],
      },
      {
        id: 'phone-restarts',
        question: 'What happens if my phone restarts?',
        answer: [
          'WakeUp is designed to automatically reschedule your enabled alarms after your Android device powers back on and finishes booting.',
          'Note that an alarm cannot ring while your phone is completely powered off. Also, on some Android devices, you may need to unlock your phone once after a restart before all background services resume normally.',
        ],
      },
    ],
  },
  {
    id: 'wakeup-missions',
    title: 'WakeUp Missions',
    items: [
      {
        id: 'what-are-missions',
        question: 'What are WakeUp Missions?',
        answer: [
          'WakeUp Missions are interactive wake-up tasks you must complete to dismiss a ringing alarm. Instead of tapping a single button and falling back asleep, missions help ensure you are genuinely awake.',
        ],
      },
      {
        id: 'math-mission',
        question: 'How does the Math mission work?',
        answer: [
          'When an alarm with the Math mission rings, WakeUp presents arithmetic problems on the alarm screen.',
          'You must calculate and enter the correct answers to the required number of problems before the alarm stops.',
        ],
      },
      {
        id: 'number-puzzle-mission',
        question: 'How does Number Puzzle work?',
        answer: [
          'The Number Puzzle mission challenges your focus by asking you to solve a number sequence or tile ordering puzzle on the screen.',
          'Once you complete the puzzle accurately, the alarm is dismissed.',
        ],
      },
      {
        id: 'step-shake-missions',
        question: 'How do Step and Shake missions work?',
        answer: [
          'Step and Shake missions use your phone\'s built-in motion sensors to get you moving:',
          '• Step Mission: Counts your physical steps until you reach the target step count.',
          '• Shake Mission: Requires you to shake your phone until the progress bar fills.',
          'Make sure you hold your device securely and be aware of your surroundings while completing physical missions.',
        ],
      },
      {
        id: 'change-selected-mission',
        question: 'Can I change my selected mission?',
        answer: [
          'Yes. You can change or remove the WakeUp Mission for any alarm at any time by editing that alarm, tapping the Mission option, selecting a different mission (or None), and saving.',
        ],
      },
    ],
  },
  {
    id: 'wakeup-max',
    title: 'WakeUp Max',
    items: [
      {
        id: 'what-is-wakeup-max',
        question: 'What is WakeUp Max?',
        answer: [
          'WakeUp Max is the planned premium tier for WakeUp, designed to offer expanded features and customization beyond the free version.',
          'Note: Live paid billing for WakeUp Max is not yet active in the current release. Core alarm and mission features remain available in the app.',
        ],
      },
      {
        id: 'wakeup-max-features',
        question: 'What additional features does it provide?',
        answer: [
          'WakeUp Max is intended to unlock advanced customization, extended mission options, and additional productivity enhancements. The exact feature set and pricing will be confirmed and clearly displayed inside the app when live billing launches.',
        ],
      },
      {
        id: 'how-to-upgrade',
        question: 'How can I upgrade?',
        answer: [
          'Once WakeUp Max billing is enabled in a future update, you will be able to upgrade directly from the WakeUp Max section inside the app settings using Google Play Billing.',
        ],
      },
      {
        id: 'restore-subscription',
        question: 'How can I restore my subscription?',
        answer: [
          'When live Google Play subscriptions are active, your entitlement will be tied to the Google Play account used for the purchase. If you reinstall the app or switch devices, signing in to the same Google Play Store account and using the Restore option in WakeUp will re-verify your subscription.',
        ],
      },
      {
        id: 'manage-subscription',
        question: 'How do I manage my subscription?',
        answer: [
          'Once live subscriptions are launched, all billing, renewals, and cancellations will be managed through the Google Play Store app under Payments & subscriptions > Subscriptions.',
        ],
      },
    ],
  },
  {
    id: 'app-settings',
    title: 'App Settings',
    items: [
      {
        id: 'light-dark-mode',
        question: 'How do I switch between Light and Dark Mode?',
        answer: [
          'Open the Settings screen in WakeUp and look for the Theme or Appearance option. From there, you can switch between Light Mode, Dark Mode, or follow your device\'s system theme (where supported).',
        ],
      },
      {
        id: 'change-profile-picture',
        question: 'How do I change my profile picture?',
        answer: [
          'Go to Settings or your Profile section in WakeUp, tap on your current avatar/profile picture, and select an image from your device or built-in options. Your profile picture is stored locally on your device.',
        ],
      },
      {
        id: 'change-username',
        question: 'How do I change my username?',
        answer: [
          'Open your Profile or Settings section in WakeUp, tap your display name, enter your preferred username, and save. Because WakeUp does not use online accounts, this name is only stored locally on your device.',
        ],
      },
      {
        id: 'change-app-language',
        question: 'How do I change the app language?',
        answer: [
          'Open Settings in WakeUp, select Language, and choose from the available languages. The interface updates to reflect your chosen language.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    title: 'Troubleshooting',
    items: [
      {
        id: 'alarm-not-appearing',
        question: 'Why does my alarm sometimes not appear?',
        answer: [
          'If an alarm rings in the background without appearing on your screen, your device may be restricting full-screen notifications or pop-up windows.',
          'Check Android Settings > Apps > WakeUp > Notifications and ensure all alarm notification channels and lock-screen / full-screen alerts are enabled. Also verify that battery optimization is disabled for WakeUp.',
        ],
      },
      {
        id: 'notifications-not-working',
        question: 'Why are notifications not working?',
        answer: [
          'Make sure Notifications are allowed for WakeUp in Android Settings > Apps > WakeUp > Notifications. On Android 13 and newer, notification permission must be explicitly granted for upcoming alarm alerts and active alarm controls to appear.',
        ],
      },
      {
        id: 'alarm-gets-stuck',
        question: 'What should I do if an alarm gets stuck?',
        answer: [
          'If an alarm screen becomes unresponsive or a mission does not register input, try locking and unlocking your screen, or check that required sensors (for Step/Shake missions) are working.',
          'If the alarm still does not stop, open Android Settings > Apps > WakeUp and tap "Force Stop" to silence it immediately, then email us with your device model and Android version so we can investigate.',
        ],
      },
      {
        id: 'contact-support',
        question: 'How do I contact support?',
        answer: [
          'You can reach the WakeUp team anytime by emailing wakeup.app.team@gmail.com. When reporting an issue, please include your Android device model, Android OS version, and a brief description of what happened.',
        ],
      },
    ],
  },
];
