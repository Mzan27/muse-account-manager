(() => {
  'use strict';

  const STORAGE_KEY = 'muse_account_manager_state_v1';
  const DEFAULT_URL = 'https://muse.ai';

  const I18N = {
    en: {
      appTitle: 'Multi Account Manager',
      appSubtitle: 'All your accounts, one place — neatly organized.',
      sidebarVersion: 'Muse Workspace · v1.1',
      localOnlyHint: 'Data is saved locally in your browser.',
      navHome: 'Home',
      navAccounts: 'Accounts',
      navGrid: 'Grid',
      navPrompts: 'Prompts',
      navNotebook: 'Notebook',
      navBackup: 'Backup',
      workspaceTitle: 'Your Digital Workspace',
      workspaceSubtitle: 'Tap an account to open its workspace.',
      statTotal: 'Total',
      statServices: 'Services',
      statOpen: 'Open',
      statPinned: 'Pinned',
      continueLabel: 'Continue',
      openBtn: 'OPEN',
      quickActions: 'Quick Actions',
      manageAll: 'MANAGE ALL',
      batchCreate: 'Batch Create',
      addAccountShort: 'Add One',
      recentTitle: 'Recent',
      seeAll: 'SEE ALL',
      yourAccounts: 'Your Accounts',
      addAccount: 'ADD ACCOUNT',
      searchPlaceholder: 'Search name, tag, email, or note...',
      filterAll: 'All',
      filterOpen: 'Page open',
      filterNever: 'Never opened',
      filterPinned: 'Pinned',
      selectMode: 'Select',
      doneSelect: 'Done',
      selectedCount: '{n} selected',
      selectAll: 'All',
      bulkPin: 'Pin',
      bulkMarkIdle: 'Set Idle',
      deleteBtn: 'Delete',
      gridTitle: 'Workspace Grid',
      gridAuto: 'Auto',
      promptsTitle: 'Prompts Library',
      newPromptBtn: 'NEW PROMPT',
      promptSearchPlaceholder: 'Search prompt title, category, or text...',
      catMuse: 'Muse',
      catContent: 'Content',
      catMedia: 'Image / Video',
      catWork: 'Work',
      addPromptModalTitle: 'New Prompt',
      editPromptModalTitle: 'Edit Prompt',
      promptFieldTitle: 'Prompt Title',
      promptFieldCategory: 'Category',
      promptFieldBody: 'Prompt Text',
      pinPromptLabel: 'Pin this prompt to the top',
      notebookTitle: 'Notebook',
      newNoteBtn: 'NEW NOTE',
      noteSearchPlaceholder: 'Search notes or linked profile...',
      addNoteModalTitle: 'New Note',
      editNoteModalTitle: 'Edit Note',
      noteFieldTitle: 'Note Title',
      noteFieldAccount: 'Linked Profile (optional)',
      noteNoAccount: 'None (general note)',
      noteFieldBody: 'Note Content',
      pinNoteLabel: 'Pin this note to the top',
      copyBtn: 'Copy',
      emptyPromptsTitle: 'No matching prompts',
      emptyPromptsDesc: 'Save your favorite Muse prompts so you can copy and reuse them in one tap.',
      emptyNotesTitle: 'No matching notes',
      emptyNotesDesc: 'Keep workspace checklists, ideas, and reminders neatly organized here.',
      backupTitle: 'Backup & Export',
      storageSize: 'Local Size',
      lastBackup: 'Last Backup',
      exportJsonTitle: 'Export JSON Backup',
      exportJsonDesc: 'Download all profiles, prompts, notes, tags, and status history in a restorable JSON file.',
      downloadJson: 'Download JSON',
      exportCsvTitle: 'Export CSV Spreadsheet',
      exportCsvDesc: 'Open in Excel or Google Sheets with full Khmer UTF-8 support.',
      downloadCsv: 'Download CSV',
      importJsonTitle: 'Import Backup',
      importJsonDesc: 'Restore from a previously exported JSON file (supports v1 & v2 backups).',
      importMerge: 'Merge (keep existing)',
      importReplace: 'Replace all',
      chooseJsonFile: 'Choose JSON File',
      copyBackupTitle: 'Quick Copy / Manage',
      copyBackupDesc: 'Copy JSON to clipboard for sharing, load sample data, or clear local accounts.',
      copyJsonBtn: 'Copy JSON to Clipboard',
      loadSampleBtn: 'Load Sample Profiles',
      clearAllBtn: 'Clear All Accounts',
      backupPrivacyNote: 'Note: All profile records are stored strictly on your device (localStorage). Web browsers isolate cookies by domain rather than per card, so avoid saving raw passwords here.',
      addAccountModalTitle: 'Add Account Profile',
      editAccountModalTitle: 'Edit Account Profile',
      fieldName: 'Profile Name',
      fieldService: 'Service',
      fieldTag: 'Tag',
      fieldEmail: 'Google Account (Email)',
      fieldBrowserProfile: 'Browser Profile',
      fieldAuthUser: 'Google authuser',
      fieldUrl: 'Workspace URL',
      fieldNotes: 'Notes (optional)',
      fieldPinned: 'Pin this account to the top',
      cancelBtn: 'Cancel',
      saveBtn: 'Save',
      batchModalTitle: 'Batch Create Profiles',
      batchModalIntro: 'Create multiple organized Muse workspace profiles in one step.',
      batchPrefix: 'Name Prefix',
      batchCount: 'Quantity (1–100)',
      batchStart: 'Start Number',
      batchAutoProfile: 'Auto-fill Browser Profile (e.g. Profile 1, Profile 2)',
      batchPadLabel: 'Pad numbers (e.g. Muse 01, Muse 02)',
      batchPinLabel: 'Pin all created profiles',
      batchPreviewLabel: 'Preview:',
      createProfilesBtn: 'Create Profiles',
      profileIdLabel: 'Profile ID',
      wsBrowserTip: 'Tip: Opening the link launches a new tab. For separate logins at the same time, use separate browser profiles or containers.',
      launchUrlBtn: 'Launch Workspace URL',
      googleLoginBtn: 'Open Google Account',
      copyChromeCmdBtn: 'Copy Chrome Launch Cmd',
      copyUrlBtn: 'Copy URL',
      markIdleBtn: 'Mark Idle',
      markOpenBtn: 'Mark Open',
      editBtn: 'Edit',
      openWorkspace: 'Open workspace',
      pinToggle: 'Pin / Unpin',
      statusToggle: 'Toggle Page open / Idle',
      duplicateBtn: 'Duplicate profile',
      exportSingleBtn: 'Export single JSON',
      statusOpen: 'Page open',
      statusNever: 'Never opened yet',
      statusIdle: 'Idle',
      justNow: 'just now',
      minsAgo: '{n}m ago',
      hrsAgo: '{n}h ago',
      daysAgo: '{n}d ago',
      emptyTitle: 'No matching accounts',
      emptyDesc: 'Try adjusting your search or filter, or create new Muse profiles.',
      toastSaved: 'Account saved',
      toastUpdated: 'Account updated',
      toastDeleted: 'Account deleted',
      toastPromptSaved: 'Prompt saved',
      toastPromptUpdated: 'Prompt updated',
      toastPromptDeleted: 'Prompt deleted',
      toastNoteSaved: 'Note saved',
      toastNoteUpdated: 'Note updated',
      toastNoteDeleted: 'Note deleted',
      toastBulkCreated: 'Created {n} profiles',
      toastBulkDeleted: 'Deleted {n} profiles',
      toastBulkPinned: 'Pinned {n} profiles',
      toastBulkIdle: 'Updated {n} profiles to Idle',
      toastExportedJson: 'JSON backup downloaded',
      toastExportedCsv: 'CSV spreadsheet downloaded',
      toastCopied: 'Copied to clipboard',
      toastCopiedCmd: 'Copied Chrome launch command',
      toastCopyFailed: 'Clipboard copy failed',
      toastImported: 'Imported {n} items',
      toastImportInvalid: 'Invalid backup JSON file',
      toastSampleLoaded: 'Sample Muse profiles loaded',
      toastCleared: 'All accounts cleared',
      toastDuplicated: 'Profile duplicated',
      confirmDeleteOne: 'Delete "{name}"?',
      confirmDeleteBulk: 'Delete {n} selected accounts?',
      confirmClearAll: 'Clear ALL saved accounts from this browser? Make sure you exported a backup first.',
      confirmReplaceImport: 'Replace existing data with {n} imported accounts?',
      noAccountsYet: 'No accounts yet',
      addFirstPrompt: 'Tap + ADD ACCOUNT or Batch Create to get started.',
      gridNoNote: 'No notes yet',
      moreItems: '+{n} more',
      copySuffix: 'Copy'
    },
    km: {
      appTitle: 'កម្មវិធីគ្រប់គ្រងគណនីច្រើន',
      appSubtitle: 'គ្រប់គណនីទាំងអស់នៅកន្លែងតែមួយ — រៀបចំបានស្អាត។',
      sidebarVersion: 'Muse Workspace · v1.1',
      localOnlyHint: 'ទិន្នន័យត្រូវបានរក្សាទុកក្នុងកម្មវិធីរុករករបស់អ្នក។',
      navHome: 'ទំព័រដើម',
      navAccounts: 'គណនី',
      navGrid: 'ក្រឡា',
      navPrompts: 'Prompts',
      navNotebook: 'កំណត់ត្រា',
      navBackup: 'បម្រុងទុក',
      workspaceTitle: 'កន្លែងធ្វើការឌីជីថលរបស់អ្នក',
      workspaceSubtitle: 'ចុចលើគណនីណាមួយដើម្បីបើកកន្លែងធ្វើការរបស់វា។',
      statTotal: 'សរុប',
      statServices: 'សេវាកម្ម',
      statOpen: 'កំពុងបើក',
      statPinned: 'បានខ្ទាស់',
      continueLabel: 'បន្ត',
      openBtn: 'បើក',
      quickActions: 'សកម្មភាពរហ័ស',
      manageAll: 'គ្រប់គ្រងទាំងអស់',
      batchCreate: 'បង្កើតច្រើន',
      addAccountShort: 'បន្ថែមមួយ',
      recentTitle: 'ថ្មីៗនេះ',
      seeAll: 'មើលទាំងអស់',
      yourAccounts: 'គណនីរបស់អ្នក',
      addAccount: 'បន្ថែមគណនី',
      searchPlaceholder: 'ស្វែងរកឈ្មោះ ស្លាក អ៊ីមែល ឬកំណត់ចំណាំ...',
      filterAll: 'ទាំងអស់',
      filterOpen: 'កំពុងបើក',
      filterNever: 'មិនទាន់បើក',
      filterPinned: 'បានខ្ទាស់',
      selectMode: 'ជ្រើសរើស',
      doneSelect: 'រួចរាល់',
      selectedCount: 'បានជ្រើស {n}',
      selectAll: 'ទាំងអស់',
      bulkPin: 'ខ្ទាស់',
      bulkMarkIdle: 'ដាក់សម្រាក',
      deleteBtn: 'លុប',
      gridTitle: 'ទិដ្ឋភាពក្រឡា (Grid)',
      gridAuto: 'ស្វ័យប្រវត្តិ',
      promptsTitle: 'បណ្ណាល័យ Prompts',
      newPromptBtn: 'PROMPT ថ្មី',
      promptSearchPlaceholder: 'ស្វែងរកចំណងជើង ប្រភេទ ឬអត្ថបទ Prompt...',
      catMuse: 'Muse',
      catContent: 'មាតិកា',
      catMedia: 'រូបភាព / វីដេអូ',
      catWork: 'ការងារ',
      addPromptModalTitle: 'បង្កើត Prompt ថ្មី',
      editPromptModalTitle: 'កែប្រែ Prompt',
      promptFieldTitle: 'ចំណងជើង Prompt',
      promptFieldCategory: 'ប្រភេទ',
      promptFieldBody: 'អត្ថបទ Prompt',
      pinPromptLabel: 'ខ្ទាស់ Prompt នេះនៅខាងលើ',
      notebookTitle: 'សៀវភៅកំណត់ត្រា (Notebook)',
      newNoteBtn: 'កំណត់ត្រាថ្មី',
      noteSearchPlaceholder: 'ស្វែងរកកំណត់ត្រា ឬ Profile...',
      addNoteModalTitle: 'បង្កើតកំណត់ត្រាថ្មី',
      editNoteModalTitle: 'កែប្រែកំណត់ត្រា',
      noteFieldTitle: 'ចំណងជើងកំណត់ត្រា',
      noteFieldAccount: 'ភ្ជាប់ជាមួយ Profile (ស្រេចចិត្ត)',
      noteNoAccount: 'គ្មាន (កំណត់ត្រាទូទៅ)',
      noteFieldBody: 'ខ្លឹមសារកំណត់ត្រា',
      pinNoteLabel: 'ខ្ទាស់កំណត់ត្រានេះនៅខាងលើ',
      copyBtn: 'ចម្លង',
      emptyPromptsTitle: 'រកមិនឃើញ Prompt ទេ',
      emptyPromptsDesc: 'រក្សាទុក Prompt ដែលអ្នកប្រើញឹកញាប់ ដើម្បីចម្លងយកទៅប្រើបានក្នុងការចុចតែម្ដង។',
      emptyNotesTitle: 'រកមិនឃើញកំណត់ត្រាទេ',
      emptyNotesDesc: 'កត់ត្រាគំនិត Checklist ឬការរំលឹកសម្រាប់គណនីនីមួយៗនៅទីនេះ។',
      backupTitle: 'បម្រុងទុក និងនាំចេញ',
      storageSize: 'ទំហំទិន្នន័យ',
      lastBackup: 'បម្រុងទុកចុងក្រោយ',
      exportJsonTitle: 'នាំចេញឯកសារ JSON',
      exportJsonDesc: 'ទាញយកគណនី Prompts កំណត់ត្រា ស្លាក និងស្ថានភាពទាំងអស់ជាឯកសារ JSON ដើម្បីស្ដារវិញបាន។',
      downloadJson: 'ទាញយក JSON',
      exportCsvTitle: 'នាំចេញតារាង CSV',
      exportCsvDesc: 'បើកក្នុង Excel ឬ Google Sheets បានដោយគាំទ្រអក្សរខ្មែរ UTF-8 ពេញលេញ។',
      downloadCsv: 'ទាញយក CSV',
      importJsonTitle: 'នាំចូលទិន្នន័យ (Import)',
      importJsonDesc: 'ស្ដារទិន្នន័យពីឯកសារ JSON (គាំទ្រទាំង v1 និង v2)។',
      importMerge: 'បញ្ចូលបន្ថែម (រក្សាចាស់)',
      importReplace: 'ជំនួសទាំងអស់',
      chooseJsonFile: 'ជ្រើសឯកសារ JSON',
      copyBackupTitle: 'ចម្លងរហ័ស / គ្រប់គ្រង',
      copyBackupDesc: 'ចម្លង JSON ទុកផ្ញើរហ័ស ផ្ទុកគណនីគំរូ ឬលុបទិន្នន័យទាំងអស់។',
      copyJsonBtn: 'ចម្លង JSON',
      loadSampleBtn: 'ផ្ទុកគណនីគំរូ',
      clearAllBtn: 'លុបគណនីទាំងអស់',
      backupPrivacyNote: 'ចំណាំ៖ ទិន្នន័យគណនីទាំងអស់ត្រូវបានរក្សាទុកតែលើឧបករណ៍អ្នកប៉ុណ្ណោះ (localStorage)។ សូមកុំរក្សាទុកពាក្យសម្ងាត់ផ្ទាល់នៅទីនេះ។',
      addAccountModalTitle: 'បន្ថែមគណនីថ្មី',
      editAccountModalTitle: 'កែប្រែព័ត៌មានគណនី',
      fieldName: 'ឈ្មោះ Profile',
      fieldService: 'សេវាកម្ម',
      fieldTag: 'ស្លាក (Tag)',
      fieldEmail: 'គណនី Google (អ៊ីមែល)',
      fieldBrowserProfile: 'Browser Profile',
      fieldAuthUser: 'Google authuser',
      fieldUrl: 'តំណ Workspace URL',
      fieldNotes: 'កំណត់ចំណាំ (ស្រេចចិត្ត)',
      fieldPinned: 'ខ្ទាស់គណនីនេះនៅខាងលើ',
      cancelBtn: 'បោះបង់',
      saveBtn: 'រក្សាទុក',
      batchModalTitle: 'បង្កើត Profile ច្រើនក្នុងពេលតែមួយ',
      batchModalIntro: 'បង្កើតគម្រោង Workspace សម្រាប់ Muse ច្រើនភ្លាមៗក្នុងជំហានតែមួយ។',
      batchPrefix: 'បុព្វបទឈ្មោះ (Prefix)',
      batchCount: 'ចំនួន (1–100)',
      batchStart: 'លេខចាប់ផ្ដើម',
      batchAutoProfile: 'បំពេញ Browser Profile ស្វ័យប្រវត្តិ (ឧ. Profile 1, Profile 2)',
      batchPadLabel: 'ដាក់លេខ 0 ខាងមុខ (ឧ. Muse 01, Muse 02)',
      batchPinLabel: 'ខ្ទាស់ Profile ដែលបង្កើតទាំងអស់',
      batchPreviewLabel: 'មើលជាមុន៖',
      createProfilesBtn: 'បង្កើត Profile',
      profileIdLabel: 'លេខសម្គាល់ Profile',
      wsBrowserTip: 'គន្លឹះ៖ ការចុចបើកតំណនឹងបើកផ្ទាំងថ្មី (New tab)។ ដើម្បីចូលគណនីផ្សេងគ្នាក្នុងពេលតែមួយ សូមប្រើ Browser profile ដាច់ដោយឡែក។',
      launchUrlBtn: 'បើកតំណ Workspace',
      googleLoginBtn: 'បើកគណនី Google',
      copyChromeCmdBtn: 'ចម្លងពាក្យបញ្ជា Chrome',
      copyUrlBtn: 'ចម្លងតំណ',
      markIdleBtn: 'ដាក់សម្រាក',
      markOpenBtn: 'ដាក់កំពុងបើក',
      editBtn: 'កែប្រែ',
      openWorkspace: 'បើកកន្លែងធ្វើការ',
      pinToggle: 'ខ្ទាស់ / ដោះខ្ទាស់',
      statusToggle: 'ប្ដូរស្ថានភាព កំពុងបើក / សម្រាក',
      duplicateBtn: 'ចម្លង Profile',
      exportSingleBtn: 'នាំចេញ JSON មួយនេះ',
      statusOpen: 'កំពុងបើក',
      statusNever: 'មិនទាន់បានបើកទេ',
      statusIdle: 'សម្រាក',
      justNow: 'មិញៗនេះ',
      minsAgo: '{n} នាទីមុន',
      hrsAgo: '{n} ម៉ោងមុន',
      daysAgo: '{n} ថ្ងៃមុន',
      emptyTitle: 'រកមិនឃើញគណនីទេ',
      emptyDesc: 'សាកល្បងផ្លាស់ប្ដូរពាក្យស្វែងរក ឬបង្កើត Profile Muse ថ្មី។',
      toastSaved: 'បានរក្សាទុកគណនី',
      toastUpdated: 'បានកែប្រែគណនី',
      toastDeleted: 'បានលុបគណនី',
      toastPromptSaved: 'បានរក្សាទុក Prompt',
      toastPromptUpdated: 'បានកែប្រែ Prompt',
      toastPromptDeleted: 'បានលុប Prompt',
      toastNoteSaved: 'បានរក្សាទុកកំណត់ត្រា',
      toastNoteUpdated: 'បានកែប្រែកំណត់ត្រា',
      toastNoteDeleted: 'បានលុបកំណត់ត្រា',
      toastBulkCreated: 'បានបង្កើត {n} Profile',
      toastBulkDeleted: 'បានលុប {n} Profile',
      toastBulkPinned: 'បានខ្ទាស់ {n} Profile',
      toastBulkIdle: 'បានដាក់សម្រាក {n} Profile',
      toastExportedJson: 'បានទាញយកឯកសារ JSON',
      toastExportedCsv: 'បានទាញយកតារាង CSV',
      toastCopied: 'បានចម្លងទុករួចរាល់',
      toastCopiedCmd: 'បានចម្លងពាក្យបញ្ជា Chrome',
      toastCopyFailed: 'មិនអាចចម្លងបានទេ',
      toastImported: 'បាននាំចូល {n} ធាតុ',
      toastImportInvalid: 'ឯកសារ JSON មិនត្រឹមត្រូវទេ',
      toastSampleLoaded: 'បានផ្ទុកគណនីគំរូ Muse',
      toastCleared: 'បានលុបគណនីទាំងអស់',
      toastDuplicated: 'បានចម្លង Profile រួចរាល់',
      confirmDeleteOne: 'តើអ្នកចង់លុប "{name}" មែនទេ?',
      confirmDeleteBulk: 'តើអ្នកចង់លុបគណនីដែលបានជ្រើស {n} មែនទេ?',
      confirmClearAll: 'តើអ្នកចង់លុបគណនីទាំងអស់មែនទេ? សូមប្រាកដថាអ្នកបាននាំចេញឯកសារបម្រុងទុកសិន។',
      confirmReplaceImport: 'ជំនួសទិន្នន័យចាស់ដោយគណនីដែលនាំចូល {n} មែនទេ?',
      noAccountsYet: 'មិនទាន់មានគណនីនៅឡើយទេ',
      addFirstPrompt: 'ចុច បន្ថែមគណនី ឬ បង្កើតច្រើន ដើម្បីចាប់ផ្ដើម។',
      gridNoNote: 'មិនទាន់មានកំណត់ចំណាំ',
      moreItems: 'និង +{n} ទៀត',
      copySuffix: 'ចម្លង'
    }
  };

  function generateSampleAccounts() {
    const now = Date.now();
    const items = [
      { name: 'Muse 5', service: 'Muse', tag: 'muse', email: '', status: 'never', pinned: true, notes: 'Primary workspace profile', ageMin: 1 },
      { name: 'Muse 3', service: 'Muse', tag: 'muse', email: '', status: 'never', pinned: false, notes: 'Content & video ideas', ageMin: 8 },
      { name: 'Muse 21', service: 'Muse', tag: 'muse', email: '', status: 'never', pinned: false, notes: '', ageMin: 24 },
      { name: 'muse 1', service: 'Muse', tag: '', email: '', status: 'open', pinned: false, notes: 'Active chat session', ageMin: 2 },
      { name: 'Muse 2', service: 'Muse', tag: 'muse', email: '', status: 'never', pinned: false, notes: 'Secondary workspace', ageMin: 60 },
      { name: 'Muse 28', service: 'Muse', tag: 'muse', email: '', status: 'idle', pinned: false, notes: 'Backup research profile', ageMin: 185 }
    ];
    return items.map((item, idx) => ({
      id: `muse_${now}_${idx + 1}`,
      name: item.name,
      service: item.service,
      tag: item.tag,
      email: item.email,
      url: DEFAULT_URL,
      notes: item.notes,
      status: item.status,
      pinned: item.pinned,
      createdAt: now - (idx + 2) * 3600000,
      lastOpenedAt: item.status === 'open' ? now - item.ageMin * 60000 : now - item.ageMin * 60000
    }));
  }

  function generateSamplePrompts() {
    const now = Date.now();
    return [
      {
        id: `prm_${now}_1`,
        title: 'Daily Muse Checklist',
        category: 'Muse',
        tag: 'daily',
        body: 'Help me organize my top 3 priorities for today. Ask before submitting any forms, changing settings, or making payments.',
        pinned: true,
        updatedAt: now - 12 * 60000
      },
      {
        id: `prm_${now}_2`,
        title: 'Khmer Social Caption Writer',
        category: 'Content',
        tag: 'khmer',
        body: 'Write a short, friendly Facebook/Telegram post in natural Khmer about a new phone arrival. Include 3 bullet highlights and a clear call to action.',
        pinned: false,
        updatedAt: now - 65 * 60000
      },
      {
        id: `prm_${now}_3`,
        title: 'Short Video Script Idea',
        category: 'Media',
        tag: 'video',
        body: 'Create a 30-second TikTok/Reels script with a strong hook (first 3 seconds), 3 quick tips, and a closing question to drive comments.',
        pinned: false,
        updatedAt: now - 3 * 3600000
      }
    ];
  }

  function generateSampleNotes(accounts = []) {
    const now = Date.now();
    const linked = accounts[0] ? accounts[0].name : 'Muse 5';
    return [
      {
        id: `note_${now}_1`,
        title: 'Workspace Setup Reminder',
        accountName: linked,
        body: 'Keep each Muse workspace in its own browser profile for separate logins. Export a JSON backup after creating new profiles.',
        pinned: true,
        updatedAt: now - 18 * 60000
      }
    ];
  }

  const initialAccounts = generateSampleAccounts();
  const defaultState = {
    lang: 'en',
    theme: 'light',
    activeTab: 'home',
    gridCols: 'auto',
    lastBackupAt: null,
    accounts: initialAccounts,
    prompts: generateSamplePrompts(),
    notes: generateSampleNotes(initialAccounts)
  };

  let state = loadState();
  let accountsFilter = 'all';
  let gridFilter = 'all';
  let promptsFilter = 'all';
  let notesFilter = 'all';
  let selectMode = false;
  let selectedIds = new Set();
  let activeMenuId = null;
  let activeWorkspaceId = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      const loadedAccounts = Array.isArray(parsed.accounts) ? parsed.accounts : generateSampleAccounts();
      return {
        lang: parsed.lang === 'km' ? 'km' : 'en',
        theme: parsed.theme === 'dark' ? 'dark' : 'light',
        activeTab: ['home', 'accounts', 'grid', 'prompts', 'notebook', 'backup'].includes(parsed.activeTab) ? parsed.activeTab : 'home',
        gridCols: ['auto', '2', '3'].includes(parsed.gridCols) ? parsed.gridCols : 'auto',
        lastBackupAt: parsed.lastBackupAt || null,
        accounts: loadedAccounts,
        prompts: Array.isArray(parsed.prompts) ? parsed.prompts : generateSamplePrompts(),
        notes: Array.isArray(parsed.notes) ? parsed.notes : generateSampleNotes(loadedAccounts)
      };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast('Storage quota exceeded');
    }
  }

  function t(key, vars = {}) {
    const dict = I18N[state.lang] || I18N.en;
    let str = dict[key] ?? I18N.en[key] ?? key;
    for (const [k, v] of Object.entries(vars)) {
      str = str.replaceAll(`{${k}}`, String(v));
    }
    return str;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatRelative(ts) {
    if (!ts) return t('justNow');
    const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diffSec < 90) return t('justNow');
    const mins = Math.floor(diffSec / 60);
    if (mins < 60) return t('minsAgo', { n: mins });
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return t('hrsAgo', { n: hrs });
    return t('daysAgo', { n: Math.floor(hrs / 24) });
  }

  function sanitizeUrl(url) {
    const trimmed = String(url || '').trim();
    if (!trimmed) return DEFAULT_URL;
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return `https://${trimmed}`;
  }

  function statusLabel(status) {
    if (status === 'open') return t('statusOpen');
    if (status === 'idle') return t('statusIdle');
    return t('statusNever');
  }

  function museIconSvg() {
    return `<svg viewBox="0 0 64 64" fill="none"><path d="M12 43C15.5 29 20.5 18 24.5 18C27.5 18 24.5 39 27.5 39C30.5 39 36.5 18 40 18C43 18 39 39 42 39C44.5 39 49 27 52.5 21C51 31 50 41 53.5 43" stroke="#0077ed" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  function sortAccounts(list) {
    return [...list].sort((a, b) => {
      if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
      return (b.lastOpenedAt || b.createdAt || 0) - (a.lastOpenedAt || a.createdAt || 0);
    });
  }

  function filterAccounts(list, query, filter) {
    const q = query.trim().toLowerCase();
    return list.filter((acc) => {
      if (filter === 'open' && acc.status !== 'open') return false;
      if (filter === 'never' && acc.status !== 'never') return false;
      if (filter === 'pinned' && !acc.pinned) return false;
      if (!q) return true;
      const haystack = `${acc.name} ${acc.service} ${acc.tag || ''} ${acc.email || ''} ${acc.browserProfile || ''} ${acc.authUser ?? ''} ${acc.notes || ''}`.toLowerCase();
      return haystack.includes(q);
    });
  }

  function uniqueServicesCount() {
    return new Set(state.accounts.map((a) => (a.service || 'Muse').trim().toLowerCase())).size;
  }

  function getNextBatchNumber(prefix) {
    const escaped = prefix.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (!escaped) return state.accounts.length + 1;
    const regex = new RegExp(`^${escaped}\\s*(\\d+)$`, 'i');
    let maxNum = 0;
    for (const acc of state.accounts) {
      const m = String(acc.name || '').trim().match(regex);
      if (m) {
        const n = parseInt(m[1], 10);
        if (n > maxNum) maxNum = n;
      }
    }
    return maxNum + 1;
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 2400);
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.body.classList.toggle('lang-km', state.lang === 'km');
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });
    document.getElementById('lang-en').classList.toggle('active', state.lang === 'en');
    document.getElementById('lang-km').classList.toggle('active', state.lang === 'km');
  }

  function applyTheme() {
    document.body.classList.toggle('theme-dark', state.theme === 'dark');
  }

  function setTab(tab) {
    if (!['home', 'accounts', 'grid', 'prompts', 'notebook', 'backup'].includes(tab)) return;
    state.activeTab = tab;
    saveState();

    document.querySelectorAll('.tab-panel').forEach((p) => {
      p.classList.toggle('active', p.id === `panel-${tab}`);
    });
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      const btnTab = btn.getAttribute('data-tab');
      const isMobPromptsActive = btn.id === 'mob-tab-prompts' && tab === 'notebook';
      btn.classList.toggle('active', btnTab === tab || isMobPromptsActive);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderAll();
  }

  function buildGoogleChooserUrl(acc) {
    const target = encodeURIComponent(sanitizeUrl(acc.url));
    if (acc.email && acc.email.trim()) {
      return `https://accounts.google.com/AccountChooser?Email=${encodeURIComponent(acc.email.trim())}&continue=${target}`;
    }
    if (acc.authUser !== '' && acc.authUser !== undefined && acc.authUser !== null) {
      return `https://accounts.google.com/AccountChooser?authuser=${encodeURIComponent(acc.authUser)}&continue=${target}`;
    }
    return `https://accounts.google.com/AccountChooser?continue=${target}`;
  }

  function renderAccountCard(acc, allowSelect = false) {
    const isSelected = selectedIds.has(acc.id);
    const serviceTag = escapeHtml(acc.service || 'Muse');
    const customTag = acc.tag && acc.tag.trim() && acc.tag.trim().toLowerCase() !== (acc.service || '').trim().toLowerCase()
      ? `<span class="tag-pill">${escapeHtml(acc.tag.trim())}</span>`
      : '';
    const profileTag = acc.browserProfile && acc.browserProfile.trim()
      ? `<span class="tag-pill">${escapeHtml(acc.browserProfile.trim())}</span>`
      : '';
    const authTag = acc.authUser !== '' && acc.authUser !== undefined && acc.authUser !== null
      ? `<span class="tag-pill">G#${escapeHtml(String(acc.authUser))}</span>`
      : '';
    const emailRow = acc.email && acc.email.trim()
      ? `<div class="account-status-row"><span>${escapeHtml(acc.email.trim())}</span></div>`
      : '';
    const pinIcon = acc.pinned ? `<span class="pin-badge" title="Pinned">★</span>` : '';
    const dotClass = acc.status === 'open' ? 'status-dot open' : 'status-dot';
    const checkHtml = allowSelect && selectMode
      ? `<input type="checkbox" class="account-select-box" data-select-id="${escapeHtml(acc.id)}" ${isSelected ? 'checked' : ''} aria-label="Select ${escapeHtml(acc.name)}" />`
      : '';

    return `
      <article class="account-card ${allowSelect && selectMode && isSelected ? 'selected' : ''}" data-account-id="${escapeHtml(acc.id)}">
        ${checkHtml}
        <div class="muse-logo-tile" aria-hidden="true">${museIconSvg()}</div>
        <div class="account-main" data-action="open" data-id="${escapeHtml(acc.id)}">
          <div class="account-title-row">
            <span class="account-name">${escapeHtml(acc.name)}</span>
            <span class="tag-pill">${serviceTag}</span>
            ${customTag}
            ${profileTag}
            ${authTag}
            ${pinIcon}
          </div>
          ${emailRow}
          <div class="account-status-row">
            <span class="${dotClass}"></span>
            <span>${escapeHtml(statusLabel(acc.status))} · ${escapeHtml(formatRelative(acc.lastOpenedAt || acc.createdAt))}</span>
          </div>
        </div>
        <button type="button" class="more-btn" data-action="menu" data-id="${escapeHtml(acc.id)}" aria-label="Account options">
          <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>
        </button>
      </article>
    `;
  }

  function renderEmptyState() {
    return `
      <div class="empty-state">
        <div class="muse-logo-tile large" aria-hidden="true">${museIconSvg()}</div>
        <h3>${escapeHtml(t('emptyTitle'))}</h3>
        <p>${escapeHtml(t('emptyDesc'))}</p>
        <div class="header-btn-group">
          <button type="button" class="btn-secondary btn-sm" data-empty-action="batch">${escapeHtml(t('batchCreate'))}</button>
          <button type="button" class="btn-primary btn-sm" data-empty-action="add">+ ${escapeHtml(t('addAccount'))}</button>
        </div>
      </div>
    `;
  }

  function renderHome() {
    const total = state.accounts.length;
    const openCount = state.accounts.filter((a) => a.status === 'open').length;
    const pinnedCount = state.accounts.filter((a) => a.pinned).length;
    const servicesCount = total ? uniqueServicesCount() : 0;

    document.getElementById('stat-total').textContent = total;
    document.getElementById('stat-services').textContent = servicesCount;
    document.getElementById('stat-open').textContent = openCount;
    document.getElementById('stat-pinned').textContent = pinnedCount;
    document.getElementById('home-accounts-count').textContent = total;
    document.getElementById('side-accounts-count').textContent = total;
    document.getElementById('side-prompts-count').textContent = state.prompts.length;
    document.getElementById('side-notes-count').textContent = state.notes.length;

    const sorted = sortAccounts(state.accounts);
    const continueBanner = document.getElementById('continue-banner');
    if (sorted.length > 0) {
      const top = sorted[0];
      continueBanner.classList.remove('hidden');
      document.getElementById('continue-name').textContent = top.name;
      document.getElementById('continue-meta').textContent = `${top.service || 'Muse'} · ${formatRelative(top.lastOpenedAt || top.createdAt)}`;
      document.getElementById('btn-continue-open').setAttribute('data-id', top.id);
    } else {
      continueBanner.classList.add('hidden');
    }

    const recentGrid = document.getElementById('recent-grid');
    if (sorted.length === 0) {
      recentGrid.innerHTML = '';
    } else {
      recentGrid.innerHTML = sorted.slice(0, 6).map((acc) => `
        <button type="button" class="recent-card" data-action="open" data-id="${escapeHtml(acc.id)}">
          <div class="muse-logo-tile" aria-hidden="true">${museIconSvg()}</div>
          <div class="recent-info">
            <div class="recent-name">${escapeHtml(acc.name)}</div>
            <div class="recent-time">${escapeHtml(formatRelative(acc.lastOpenedAt || acc.createdAt))}</div>
          </div>
        </button>
      `).join('');
    }

    const homeList = document.getElementById('home-accounts-list');
    if (sorted.length === 0) {
      homeList.innerHTML = renderEmptyState();
    } else {
      homeList.innerHTML = sorted.slice(0, 5).map((acc) => renderAccountCard(acc, false)).join('');
    }
  }

  function renderAccounts() {
    const query = document.getElementById('accounts-search').value || '';
    const filtered = sortAccounts(filterAccounts(state.accounts, query, accountsFilter));
    document.getElementById('accounts-tab-count').textContent = state.accounts.length;

    const bulkBar = document.getElementById('bulk-bar');
    const toggleBtn = document.getElementById('btn-toggle-select');
    toggleBtn.textContent = selectMode ? t('doneSelect') : t('selectMode');
    bulkBar.classList.toggle('hidden', !selectMode);
    document.getElementById('bulk-count').textContent = t('selectedCount', { n: selectedIds.size });

    const listEl = document.getElementById('accounts-list');
    if (filtered.length === 0) {
      listEl.innerHTML = renderEmptyState();
    } else {
      listEl.innerHTML = filtered.map((acc) => renderAccountCard(acc, true)).join('');
    }
  }

  function renderGrid() {
    const query = document.getElementById('grid-search').value || '';
    const filtered = sortAccounts(filterAccounts(state.accounts, query, gridFilter));
    const grid = document.getElementById('workspace-grid');

    grid.className = 'workspace-grid';
    if (state.gridCols === '2') grid.classList.add('cols-2');
    else if (state.gridCols === '3') grid.classList.add('cols-3');
    else grid.classList.add('cols-auto');

    document.querySelectorAll('.density-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-cols') === state.gridCols);
    });

    const tiles = filtered.map((acc) => {
      const dotClass = acc.status === 'open' ? 'status-dot open' : 'status-dot';
      const noteText = acc.notes && acc.notes.trim() ? acc.notes.trim() : t('gridNoNote');
      return `
        <article class="grid-tile">
          <div class="grid-tile-head">
            <div class="muse-logo-tile" aria-hidden="true">${museIconSvg()}</div>
            <button type="button" class="more-btn" data-action="menu" data-id="${escapeHtml(acc.id)}" aria-label="Options">
              <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>
            </button>
          </div>
          <div class="grid-tile-name">${acc.pinned ? '★ ' : ''}${escapeHtml(acc.name)}</div>
          <div class="grid-tile-note">${escapeHtml(noteText)}</div>
          <div class="grid-tile-footer">
            <span class="account-status-row" style="margin:0;">
              <span class="${dotClass}"></span>
              <span>${escapeHtml(acc.tag || acc.service || 'Muse')}</span>
            </span>
            <button type="button" class="btn-primary btn-xs" data-action="open" data-id="${escapeHtml(acc.id)}">${escapeHtml(t('openBtn'))}</button>
          </div>
        </article>
      `;
    }).join('');

    const addTile = `
      <button type="button" class="grid-add-tile" data-empty-action="batch">
        <span style="font-size:1.6rem;line-height:1;">+</span>
        <span>${escapeHtml(t('batchCreate'))}</span>
      </button>
    `;

    grid.innerHTML = tiles + addTile;
  }

  function categoryLabel(cat) {
    if (cat === 'Content') return t('catContent');
    if (cat === 'Media') return t('catMedia');
    if (cat === 'Work') return t('catWork');
    return t('catMuse');
  }

  function categoryClass(cat) {
    if (cat === 'Content') return 'cat-pill cat-content';
    if (cat === 'Media') return 'cat-pill cat-media';
    if (cat === 'Work') return 'cat-pill cat-work';
    return 'cat-pill';
  }

  function renderPrompts() {
    const query = (document.getElementById('prompts-search').value || '').trim().toLowerCase();
    document.getElementById('prompts-tab-count').textContent = state.prompts.length;
    const list = [...state.prompts]
      .sort((a, b) => (Boolean(b.pinned) - Boolean(a.pinned)) || ((b.updatedAt || 0) - (a.updatedAt || 0)))
      .filter((p) => {
        if (promptsFilter === 'pinned' && !p.pinned) return false;
        if (promptsFilter !== 'all' && promptsFilter !== 'pinned' && p.category !== promptsFilter) return false;
        if (!query) return true;
        return `${p.title} ${p.category} ${p.tag || ''} ${p.body}`.toLowerCase().includes(query);
      });

    const container = document.getElementById('prompts-list');
    if (list.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>${escapeHtml(t('emptyPromptsTitle'))}</h3>
          <p>${escapeHtml(t('emptyPromptsDesc'))}</p>
          <button type="button" class="btn-primary btn-sm" data-empty-lib="prompt">+ ${escapeHtml(t('newPromptBtn'))}</button>
        </div>
      `;
      return;
    }

    container.innerHTML = list.map((p) => `
      <article class="library-card">
        <div class="library-card-head">
          <div class="library-card-title-group">
            <h3 class="library-card-title">${escapeHtml(p.title)}</h3>
            <div class="library-meta-row">
              <span class="${categoryClass(p.category)}">${escapeHtml(categoryLabel(p.category))}</span>
              ${p.tag ? `<span class="tag-pill">${escapeHtml(p.tag)}</span>` : ''}
              <span>${escapeHtml(formatRelative(p.updatedAt))}</span>
            </div>
          </div>
          <button type="button" class="pin-btn ${p.pinned ? 'active' : ''}" data-prompt-action="pin" data-id="${escapeHtml(p.id)}" aria-label="Pin prompt">${p.pinned ? '★' : '☆'}</button>
        </div>
        <p class="library-card-body">${escapeHtml(p.body)}</p>
        <div class="library-card-footer">
          <button type="button" class="btn-primary btn-xs" data-prompt-action="copy" data-id="${escapeHtml(p.id)}">${escapeHtml(t('copyBtn'))}</button>
          <div class="library-actions">
            <button type="button" class="btn-secondary btn-xs" data-prompt-action="edit" data-id="${escapeHtml(p.id)}">${escapeHtml(t('editBtn'))}</button>
            <button type="button" class="btn-danger-outline btn-xs" data-prompt-action="delete" data-id="${escapeHtml(p.id)}">${escapeHtml(t('deleteBtn'))}</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  function renderNotes() {
    const query = (document.getElementById('notes-search').value || '').trim().toLowerCase();
    document.getElementById('notes-tab-count').textContent = state.notes.length;
    const list = [...state.notes]
      .sort((a, b) => (Boolean(b.pinned) - Boolean(a.pinned)) || ((b.updatedAt || 0) - (a.updatedAt || 0)))
      .filter((n) => {
        if (notesFilter === 'pinned' && !n.pinned) return false;
        if (!query) return true;
        return `${n.title} ${n.accountName || ''} ${n.body}`.toLowerCase().includes(query);
      });

    const container = document.getElementById('notes-list');
    if (list.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>${escapeHtml(t('emptyNotesTitle'))}</h3>
          <p>${escapeHtml(t('emptyNotesDesc'))}</p>
          <button type="button" class="btn-primary btn-sm" data-empty-lib="note">+ ${escapeHtml(t('newNoteBtn'))}</button>
        </div>
      `;
      return;
    }

    container.innerHTML = list.map((n) => `
      <article class="library-card">
        <div class="library-card-head">
          <div class="library-card-title-group">
            <h3 class="library-card-title">${escapeHtml(n.title)}</h3>
            <div class="library-meta-row">
              ${n.accountName ? `<span class="tag-pill">${escapeHtml(n.accountName)}</span>` : ''}
              <span>${escapeHtml(formatRelative(n.updatedAt))}</span>
            </div>
          </div>
          <button type="button" class="pin-btn ${n.pinned ? 'active' : ''}" data-note-action="pin" data-id="${escapeHtml(n.id)}" aria-label="Pin note">${n.pinned ? '★' : '☆'}</button>
        </div>
        <p class="library-card-body">${escapeHtml(n.body)}</p>
        <div class="library-card-footer">
          <button type="button" class="btn-secondary btn-xs" data-note-action="copy" data-id="${escapeHtml(n.id)}">${escapeHtml(t('copyBtn'))}</button>
          <div class="library-actions">
            <button type="button" class="btn-secondary btn-xs" data-note-action="edit" data-id="${escapeHtml(n.id)}">${escapeHtml(t('editBtn'))}</button>
            <button type="button" class="btn-danger-outline btn-xs" data-note-action="delete" data-id="${escapeHtml(n.id)}">${escapeHtml(t('deleteBtn'))}</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  function renderBackup() {
    document.getElementById('backup-count').textContent = state.accounts.length;
    document.getElementById('backup-prompts-count').textContent = state.prompts.length;
    document.getElementById('backup-notes-count').textContent = state.notes.length;
    const raw = JSON.stringify(state);
    const kb = (new Blob([raw]).size / 1024).toFixed(1);
    document.getElementById('backup-size').textContent = `${kb} KB`;
    document.getElementById('backup-last').textContent = state.lastBackupAt
      ? formatRelative(state.lastBackupAt)
      : '—';
  }

  function renderAll() {
    applyI18n();
    applyTheme();
    renderHome();
    renderAccounts();
    renderGrid();
    renderPrompts();
    renderNotes();
    renderBackup();
  }

  /* ==========================================================================
     Modals & Actions
     ========================================================================== */

  function openModal(id) {
    document.getElementById(id).classList.remove('hidden');
  }

  function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
  }

  function openAddAccountModal(existing = null) {
    const titleEl = document.getElementById('modal-account-title');
    titleEl.textContent = existing ? t('editAccountModalTitle') : t('addAccountModalTitle');
    document.getElementById('field-id').value = existing ? existing.id : '';
    document.getElementById('field-name').value = existing ? existing.name : `Muse ${getNextBatchNumber('Muse')}`;
    document.getElementById('field-service').value = existing ? (existing.service || 'Muse') : 'Muse';
    document.getElementById('field-tag').value = existing ? (existing.tag || '') : 'muse';
    document.getElementById('field-email').value = existing ? (existing.email || '') : '';
    document.getElementById('field-profile').value = existing ? (existing.browserProfile || '') : '';
    document.getElementById('field-authuser').value = existing && existing.authUser !== undefined && existing.authUser !== null ? existing.authUser : '';
    document.getElementById('field-url').value = existing ? (existing.url || DEFAULT_URL) : DEFAULT_URL;
    document.getElementById('field-notes').value = existing ? (existing.notes || '') : '';
    document.getElementById('field-pinned').checked = existing ? Boolean(existing.pinned) : false;
    openModal('modal-account');
    setTimeout(() => document.getElementById('field-name').focus(), 40);
  }

  function openBatchModal() {
    const prefixInput = document.getElementById('batch-prefix');
    const prefix = prefixInput.value.trim() || 'Muse';
    document.getElementById('batch-start').value = getNextBatchNumber(prefix);
    updateBatchPreview();
    openModal('modal-batch');
  }

  function updateBatchPreview() {
    const prefix = document.getElementById('batch-prefix').value.trim() || 'Muse';
    const start = Math.max(1, parseInt(document.getElementById('batch-start').value, 10) || 1);
    const count = Math.min(100, Math.max(1, parseInt(document.getElementById('batch-count').value, 10) || 1));
    const pad = document.getElementById('batch-pad').checked;
    const width = Math.max(2, String(start + count - 1).length);

    const pills = [];
    const maxPreview = Math.min(count, 6);
    for (let i = 0; i < maxPreview; i++) {
      const num = start + i;
      const numStr = pad ? String(num).padStart(width, '0') : String(num);
      pills.push(`<span class="tag-pill">${escapeHtml(prefix)} ${escapeHtml(numStr)}</span>`);
    }
    if (count > maxPreview) {
      pills.push(`<span class="tag-pill">${escapeHtml(t('moreItems', { n: count - maxPreview }))}</span>`);
    }
    document.getElementById('batch-preview-pills').innerHTML = pills.join('');
  }

  function openWorkspace(id) {
    const acc = state.accounts.find((a) => a.id === id);
    if (!acc) return;
    activeWorkspaceId = id;
    acc.status = 'open';
    acc.lastOpenedAt = Date.now();
    saveState();
    renderAll();

    document.getElementById('ws-title').textContent = acc.name;
    const statusEl = document.getElementById('ws-status-line');
    statusEl.textContent = `● ${statusLabel(acc.status)}`;
    statusEl.classList.toggle('open', acc.status === 'open');
    document.getElementById('ws-service').textContent = acc.service || 'Muse';
    document.getElementById('ws-tag').textContent = acc.tag || '—';
    document.getElementById('ws-profile-id').textContent = acc.id;
    document.getElementById('ws-email').textContent = acc.email || '—';
    document.getElementById('ws-profile').textContent = acc.browserProfile || '—';
    const hasAuth = acc.authUser !== '' && acc.authUser !== undefined && acc.authUser !== null;
    document.getElementById('ws-authuser').textContent = hasAuth ? `authuser=${acc.authUser}` : '—';
    document.getElementById('ws-notes').value = acc.notes || '';
    document.getElementById('ws-open-link').href = sanitizeUrl(acc.url);
    const hasGoogle = Boolean((acc.email && acc.email.trim()) || hasAuth);
    const hasProfile = Boolean(acc.browserProfile && acc.browserProfile.trim());
    document.getElementById('ws-google-actions').classList.toggle('hidden', !(hasGoogle || hasProfile));
    const googleLink = document.getElementById('ws-google-login');
    googleLink.classList.toggle('hidden', !hasGoogle);
    if (hasGoogle) googleLink.href = buildGoogleChooserUrl(acc);
    document.getElementById('ws-copy-cmd').classList.toggle('hidden', !hasProfile);
    document.getElementById('ws-toggle-status').textContent = acc.status === 'open' ? t('markIdleBtn') : t('markOpenBtn');

    openModal('modal-workspace');
  }

  function openPromptModal(existing = null) {
    document.getElementById('modal-prompt-title').textContent = existing ? t('editPromptModalTitle') : t('addPromptModalTitle');
    document.getElementById('prompt-id').value = existing ? existing.id : '';
    document.getElementById('prompt-title').value = existing ? existing.title : '';
    document.getElementById('prompt-category').value = existing ? (existing.category || 'Muse') : 'Muse';
    document.getElementById('prompt-tag').value = existing ? (existing.tag || '') : '';
    document.getElementById('prompt-body').value = existing ? (existing.body || '') : '';
    document.getElementById('prompt-pinned').checked = existing ? Boolean(existing.pinned) : false;
    openModal('modal-prompt');
    setTimeout(() => document.getElementById('prompt-title').focus(), 40);
  }

  function openNoteModal(existing = null) {
    document.getElementById('modal-note-title').textContent = existing ? t('editNoteModalTitle') : t('addNoteModalTitle');
    document.getElementById('note-id').value = existing ? existing.id : '';
    document.getElementById('note-title').value = existing ? existing.title : '';
    const select = document.getElementById('note-account');
    const options = [`<option value="">${escapeHtml(t('noteNoAccount'))}</option>`]
      .concat(sortAccounts(state.accounts).map((a) => `<option value="${escapeHtml(a.name)}">${escapeHtml(a.name)}</option>`));
    select.innerHTML = options.join('');
    select.value = existing ? (existing.accountName || '') : '';
    document.getElementById('note-body').value = existing ? (existing.body || '') : '';
    document.getElementById('note-pinned').checked = existing ? Boolean(existing.pinned) : false;
    openModal('modal-note');
    setTimeout(() => document.getElementById('note-title').focus(), 40);
  }

  function openContextMenu(id) {
    const acc = state.accounts.find((a) => a.id === id);
    if (!acc) return;
    activeMenuId = id;
    document.getElementById('menu-title').textContent = acc.name;
    openModal('modal-menu');
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportJsonBackup(singleAccount = null) {
    const payload = singleAccount
      ? {
          app: 'Multi Account Manager - Muse Workspace',
          version: 2,
          exportedAt: new Date().toISOString(),
          accounts: [singleAccount]
        }
      : {
          app: 'Multi Account Manager - Muse Workspace',
          version: 2,
          exportedAt: new Date().toISOString(),
          accounts: state.accounts,
          prompts: state.prompts,
          notes: state.notes
        };
    const dateStamp = new Date().toISOString().slice(0, 10);
    const fname = singleAccount
      ? `muse-profile-${singleAccount.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.json`
      : `muse-accounts-backup-${dateStamp}.json`;
    downloadFile(fname, JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
    if (!singleAccount) {
      state.lastBackupAt = Date.now();
      saveState();
      renderBackup();
    }
    showToast(t('toastExportedJson'));
  }

  function exportCsvBackup() {
    const headers = ['ID', 'Name', 'Service', 'Tag', 'GoogleEmail', 'BrowserProfile', 'AuthUser', 'URL', 'Status', 'Pinned', 'Notes', 'CreatedAt', 'LastOpenedAt'];
    const csvCell = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = state.accounts.map((a) => [
      a.id,
      a.name,
      a.service,
      a.tag,
      a.email,
      a.browserProfile || '',
      a.authUser ?? '',
      a.url,
      a.status,
      a.pinned ? 'yes' : 'no',
      a.notes,
      a.createdAt ? new Date(a.createdAt).toISOString() : '',
      a.lastOpenedAt ? new Date(a.lastOpenedAt).toISOString() : ''
    ].map(csvCell).join(','));
    // Add UTF-8 BOM so Khmer script opens cleanly in Microsoft Excel
    const csv = '\uFEFF' + [headers.join(','), ...rows].join('\n');
    downloadFile(`muse-accounts-${new Date().toISOString().slice(0, 10)}.csv`, csv, 'text/csv;charset=utf-8');
    state.lastBackupAt = Date.now();
    saveState();
    renderBackup();
    showToast(t('toastExportedCsv'));
  }

  function normalizeImportedAccount(raw, idx) {
    if (!raw || typeof raw !== 'object' || !raw.name) return null;
    return {
      id: typeof raw.id === 'string' && raw.id.trim() ? raw.id.trim() : `muse_imp_${Date.now()}_${idx}`,
      name: String(raw.name).trim().slice(0, 60),
      service: String(raw.service || 'Muse').trim().slice(0, 30),
      tag: String(raw.tag || '').trim().slice(0, 30),
      email: String(raw.email || '').trim().slice(0, 100),
      browserProfile: String(raw.browserProfile || '').trim().slice(0, 60),
      authUser: raw.authUser !== undefined && raw.authUser !== null ? String(raw.authUser).trim().slice(0, 10) : '',
      url: sanitizeUrl(raw.url || DEFAULT_URL),
      notes: String(raw.notes || '').trim().slice(0, 300),
      status: ['open', 'idle', 'never'].includes(raw.status) ? raw.status : 'never',
      pinned: Boolean(raw.pinned),
      createdAt: Number(raw.createdAt) || Date.now(),
      lastOpenedAt: Number(raw.lastOpenedAt) || Number(raw.createdAt) || Date.now()
    };
  }

  function normalizeImportedPrompt(raw, idx) {
    if (!raw || typeof raw !== 'object' || !raw.title || !raw.body) return null;
    return {
      id: typeof raw.id === 'string' && raw.id.trim() ? raw.id.trim() : `prm_imp_${Date.now()}_${idx}`,
      title: String(raw.title).trim().slice(0, 80),
      category: ['Muse', 'Content', 'Media', 'Work'].includes(raw.category) ? raw.category : 'Muse',
      tag: String(raw.tag || '').trim().slice(0, 30),
      body: String(raw.body).trim().slice(0, 2000),
      pinned: Boolean(raw.pinned),
      updatedAt: Number(raw.updatedAt) || Date.now()
    };
  }

  function normalizeImportedNote(raw, idx) {
    if (!raw || typeof raw !== 'object' || !raw.title || !raw.body) return null;
    return {
      id: typeof raw.id === 'string' && raw.id.trim() ? raw.id.trim() : `note_imp_${Date.now()}_${idx}`,
      title: String(raw.title).trim().slice(0, 80),
      accountName: String(raw.accountName || '').trim().slice(0, 60),
      body: String(raw.body).trim().slice(0, 3000),
      pinned: Boolean(raw.pinned),
      updatedAt: Number(raw.updatedAt) || Date.now()
    };
  }

  function handleImportFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const list = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.accounts) ? parsed.accounts : null);
        if (!list) throw new Error('bad format');
        const cleaned = list.map((item, i) => normalizeImportedAccount(item, i)).filter(Boolean);
        const importedPrompts = Array.isArray(parsed.prompts) ? parsed.prompts.map((item, i) => normalizeImportedPrompt(item, i)).filter(Boolean) : [];
        const importedNotes = Array.isArray(parsed.notes) ? parsed.notes.map((item, i) => normalizeImportedNote(item, i)).filter(Boolean) : [];
        if (cleaned.length === 0 && importedPrompts.length === 0 && importedNotes.length === 0) throw new Error('empty');

        const mode = document.getElementById('import-mode').value;
        if (mode === 'replace') {
          if (!confirm(t('confirmReplaceImport', { n: cleaned.length }))) return;
          state.accounts = cleaned;
          if (Array.isArray(parsed.prompts)) state.prompts = importedPrompts;
          if (Array.isArray(parsed.notes)) state.notes = importedNotes;
        } else {
          const existingAccIds = new Set(state.accounts.map((a) => a.id));
          cleaned.forEach((acc, i) => {
            if (existingAccIds.has(acc.id)) acc.id = `muse_mrg_${Date.now()}_${i}`;
            state.accounts.push(acc);
          });
          const existingPrmIds = new Set(state.prompts.map((p) => p.id));
          importedPrompts.forEach((prm, i) => {
            if (existingPrmIds.has(prm.id)) prm.id = `prm_mrg_${Date.now()}_${i}`;
            state.prompts.push(prm);
          });
          const existingNoteIds = new Set(state.notes.map((n) => n.id));
          importedNotes.forEach((note, i) => {
            if (existingNoteIds.has(note.id)) note.id = `note_mrg_${Date.now()}_${i}`;
            state.notes.push(note);
          });
        }
        saveState();
        renderAll();
        showToast(t('toastImported', { n: cleaned.length + importedPrompts.length + importedNotes.length }));
      } catch {
        showToast(t('toastImportInvalid'));
      }
    };
    reader.readAsText(file);
  }

  /* ==========================================================================
     Event Wiring
     ========================================================================== */

  function bindEvents() {
    // Tab navigation
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => setTab(btn.getAttribute('data-tab')));
    });

    document.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => setTab(btn.getAttribute('data-jump')));
    });

    // Language switch
    document.getElementById('lang-en').addEventListener('click', () => {
      state.lang = 'en';
      saveState();
      renderAll();
    });
    document.getElementById('lang-km').addEventListener('click', () => {
      state.lang = 'km';
      saveState();
      renderAll();
    });

    // Theme switch
    document.getElementById('btn-theme-toggle').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
    });

    // Continue banner open
    document.getElementById('btn-continue-open').addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-id');
      if (id) openWorkspace(id);
    });

    // Quick add / batch buttons
    ['home-btn-add', 'btn-open-add'].forEach((id) => {
      document.getElementById(id).addEventListener('click', () => openAddAccountModal());
    });
    ['qa-batch', 'btn-open-batch', 'side-btn-batch'].forEach((id) => {
      document.getElementById(id).addEventListener('click', openBatchModal);
    });

    // Modal close triggers
    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close')));
    });
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.add('hidden');
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop').forEach((m) => m.classList.add('hidden'));
      }
    });

    // Save single account form
    document.getElementById('form-account').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('field-id').value;
      const name = document.getElementById('field-name').value.trim();
      const service = document.getElementById('field-service').value.trim() || 'Muse';
      const tag = document.getElementById('field-tag').value.trim();
      const email = document.getElementById('field-email').value.trim();
      const browserProfile = document.getElementById('field-profile').value.trim();
      const authUser = document.getElementById('field-authuser').value.trim();
      const url = sanitizeUrl(document.getElementById('field-url').value);
      const notes = document.getElementById('field-notes').value.trim();
      const pinned = document.getElementById('field-pinned').checked;
      if (!name) return;

      if (id) {
        const existing = state.accounts.find((a) => a.id === id);
        if (existing) {
          Object.assign(existing, { name, service, tag, email, browserProfile, authUser, url, notes, pinned });
          showToast(t('toastUpdated'));
        }
      } else {
        const now = Date.now();
        state.accounts.unshift({
          id: `muse_${now}_${Math.floor(Math.random() * 1000)}`,
          name,
          service,
          tag,
          email,
          browserProfile,
          authUser,
          url,
          notes,
          pinned,
          status: 'never',
          createdAt: now,
          lastOpenedAt: now
        });
        showToast(t('toastSaved'));
      }

      saveState();
      closeModal('modal-account');
      renderAll();
    });

    // Batch form live preview
    ['batch-prefix', 'batch-start', 'batch-count', 'batch-pad'].forEach((id) => {
      document.getElementById(id).addEventListener('input', updateBatchPreview);
      document.getElementById(id).addEventListener('change', updateBatchPreview);
    });

    // Submit batch create
    document.getElementById('form-batch').addEventListener('submit', (e) => {
      e.preventDefault();
      const prefix = document.getElementById('batch-prefix').value.trim() || 'Muse';
      const count = Math.min(100, Math.max(1, parseInt(document.getElementById('batch-count').value, 10) || 1));
      const start = Math.max(1, parseInt(document.getElementById('batch-start').value, 10) || 1);
      const tag = document.getElementById('batch-tag').value.trim();
      const service = document.getElementById('batch-service').value.trim() || 'Muse';
      const url = sanitizeUrl(document.getElementById('batch-url').value);
      const autoProfile = document.getElementById('batch-auto-profile').checked;
      const pad = document.getElementById('batch-pad').checked;
      const pin = document.getElementById('batch-pin').checked;
      const width = Math.max(2, String(start + count - 1).length);
      const now = Date.now();

      for (let i = 0; i < count; i++) {
        const num = start + i;
        const numStr = pad ? String(num).padStart(width, '0') : String(num);
        state.accounts.unshift({
          id: `muse_${now}_${num}_${Math.floor(Math.random() * 1000)}`,
          name: `${prefix} ${numStr}`,
          service,
          tag,
          email: '',
          browserProfile: autoProfile ? `Profile ${num}` : '',
          authUser: '',
          url,
          notes: '',
          status: 'never',
          pinned: pin,
          createdAt: now + i,
          lastOpenedAt: now + i
        });
      }

      saveState();
      closeModal('modal-batch');
      renderAll();
      showToast(t('toastBulkCreated', { n: count }));
    });

    // Search & filter controls
    document.getElementById('accounts-search').addEventListener('input', renderAccounts);
    document.getElementById('grid-search').addEventListener('input', renderGrid);

    document.querySelectorAll('#accounts-filter-chips .filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        accountsFilter = chip.getAttribute('data-filter');
        document.querySelectorAll('#accounts-filter-chips .filter-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        renderAccounts();
      });
    });

    document.querySelectorAll('#grid-filter-chips .filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        gridFilter = chip.getAttribute('data-filter');
        document.querySelectorAll('#grid-filter-chips .filter-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        renderGrid();
      });
    });

    // Grid density toggle
    document.querySelectorAll('.density-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.gridCols = btn.getAttribute('data-cols');
        saveState();
        renderGrid();
      });
    });

    // Bulk selection mode
    document.getElementById('btn-toggle-select').addEventListener('click', () => {
      selectMode = !selectMode;
      selectedIds.clear();
      renderAccounts();
    });

    document.getElementById('bulk-select-all').addEventListener('click', () => {
      const query = document.getElementById('accounts-search').value || '';
      const visible = filterAccounts(state.accounts, query, accountsFilter);
      if (selectedIds.size === visible.length) {
        selectedIds.clear();
      } else {
        visible.forEach((a) => selectedIds.add(a.id));
      }
      renderAccounts();
    });

    document.getElementById('bulk-pin').addEventListener('click', () => {
      if (!selectedIds.size) return;
      state.accounts.forEach((a) => {
        if (selectedIds.has(a.id)) a.pinned = true;
      });
      const n = selectedIds.size;
      selectMode = false;
      selectedIds.clear();
      saveState();
      renderAll();
      showToast(t('toastBulkPinned', { n }));
    });

    document.getElementById('bulk-close').addEventListener('click', () => {
      if (!selectedIds.size) return;
      state.accounts.forEach((a) => {
        if (selectedIds.has(a.id)) a.status = 'idle';
      });
      const n = selectedIds.size;
      selectMode = false;
      selectedIds.clear();
      saveState();
      renderAll();
      showToast(t('toastBulkIdle', { n }));
    });

    document.getElementById('bulk-delete').addEventListener('click', () => {
      if (!selectedIds.size) return;
      const n = selectedIds.size;
      if (!confirm(t('confirmDeleteBulk', { n }))) return;
      state.accounts = state.accounts.filter((a) => !selectedIds.has(a.id));
      selectMode = false;
      selectedIds.clear();
      saveState();
      renderAll();
      showToast(t('toastBulkDeleted', { n }));
    });

    // Delegated clicks for cards, grid tiles, empty state buttons
    document.getElementById('main-content').addEventListener('click', (e) => {
      const emptyAction = e.target.closest('[data-empty-action]');
      if (emptyAction) {
        if (emptyAction.getAttribute('data-empty-action') === 'batch') openBatchModal();
        else openAddAccountModal();
        return;
      }

      const checkbox = e.target.closest('[data-select-id]');
      if (checkbox) {
        const id = checkbox.getAttribute('data-select-id');
        if (checkbox.checked) selectedIds.add(id);
        else selectedIds.delete(id);
        renderAccounts();
        return;
      }

      const actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;
      const action = actionEl.getAttribute('data-action');
      const id = actionEl.getAttribute('data-id');
      if (action === 'open') openWorkspace(id);
      if (action === 'menu') openContextMenu(id);
    });

    // Workspace modal controls
    document.getElementById('ws-notes').addEventListener('input', (e) => {
      const acc = state.accounts.find((a) => a.id === activeWorkspaceId);
      if (!acc) return;
      acc.notes = e.target.value;
      saveState();
      renderGrid();
    });

    document.getElementById('ws-copy-url').addEventListener('click', async () => {
      const acc = state.accounts.find((a) => a.id === activeWorkspaceId);
      if (!acc) return;
      try {
        await navigator.clipboard.writeText(sanitizeUrl(acc.url));
        showToast(t('toastCopied'));
      } catch {
        showToast(t('toastCopyFailed'));
      }
    });

    document.getElementById('ws-copy-cmd').addEventListener('click', async () => {
      const acc = state.accounts.find((a) => a.id === activeWorkspaceId);
      if (!acc || !acc.browserProfile) return;
      const safeProf = String(acc.browserProfile).replace(/"/g, '\\"');
      const safeUrl = sanitizeUrl(acc.url).replace(/"/g, '\\"');
      const cmd = `chrome --profile-directory="${safeProf}" "${safeUrl}"`;
      try {
        await navigator.clipboard.writeText(cmd);
        showToast(t('toastCopiedCmd'));
      } catch {
        showToast(t('toastCopyFailed'));
      }
    });

    document.getElementById('ws-toggle-status').addEventListener('click', () => {
      const acc = state.accounts.find((a) => a.id === activeWorkspaceId);
      if (!acc) return;
      acc.status = acc.status === 'open' ? 'idle' : 'open';
      saveState();
      renderAll();
      const statusEl = document.getElementById('ws-status-line');
      statusEl.textContent = `● ${statusLabel(acc.status)}`;
      statusEl.classList.toggle('open', acc.status === 'open');
      document.getElementById('ws-toggle-status').textContent = acc.status === 'open' ? t('markIdleBtn') : t('markOpenBtn');
    });

    document.getElementById('ws-edit-btn').addEventListener('click', () => {
      const acc = state.accounts.find((a) => a.id === activeWorkspaceId);
      if (!acc) return;
      closeModal('modal-workspace');
      openAddAccountModal(acc);
    });

    document.getElementById('ws-delete-btn').addEventListener('click', () => {
      const acc = state.accounts.find((a) => a.id === activeWorkspaceId);
      if (!acc) return;
      if (!confirm(t('confirmDeleteOne', { name: acc.name }))) return;
      state.accounts = state.accounts.filter((a) => a.id !== acc.id);
      closeModal('modal-workspace');
      saveState();
      renderAll();
      showToast(t('toastDeleted'));
    });

    // Context menu actions
    document.getElementById('menu-open').addEventListener('click', () => {
      closeModal('modal-menu');
      if (activeMenuId) openWorkspace(activeMenuId);
    });
    document.getElementById('menu-pin').addEventListener('click', () => {
      const acc = state.accounts.find((a) => a.id === activeMenuId);
      if (acc) {
        acc.pinned = !acc.pinned;
        saveState();
        renderAll();
      }
      closeModal('modal-menu');
    });
    document.getElementById('menu-status').addEventListener('click', () => {
      const acc = state.accounts.find((a) => a.id === activeMenuId);
      if (acc) {
        acc.status = acc.status === 'open' ? 'idle' : 'open';
        acc.lastOpenedAt = Date.now();
        saveState();
        renderAll();
      }
      closeModal('modal-menu');
    });
    document.getElementById('menu-edit').addEventListener('click', () => {
      const acc = state.accounts.find((a) => a.id === activeMenuId);
      closeModal('modal-menu');
      if (acc) openAddAccountModal(acc);
    });
    document.getElementById('menu-duplicate').addEventListener('click', () => {
      const acc = state.accounts.find((a) => a.id === activeMenuId);
      if (acc) {
        const now = Date.now();
        state.accounts.unshift({
          ...acc,
          id: `muse_${now}_${Math.floor(Math.random() * 1000)}`,
          name: `${acc.name} (${t('copySuffix')})`,
          status: 'never',
          createdAt: now,
          lastOpenedAt: now
        });
        saveState();
        renderAll();
        showToast(t('toastDuplicated'));
      }
      closeModal('modal-menu');
    });
    document.getElementById('menu-export-one').addEventListener('click', () => {
      const acc = state.accounts.find((a) => a.id === activeMenuId);
      closeModal('modal-menu');
      if (acc) exportJsonBackup(acc);
    });
    document.getElementById('menu-delete').addEventListener('click', () => {
      const acc = state.accounts.find((a) => a.id === activeMenuId);
      closeModal('modal-menu');
      if (!acc) return;
      if (!confirm(t('confirmDeleteOne', { name: acc.name }))) return;
      state.accounts = state.accounts.filter((a) => a.id !== acc.id);
      saveState();
      renderAll();
      showToast(t('toastDeleted'));
    });

    // Prompts Library & Notebook events
    document.getElementById('btn-new-prompt').addEventListener('click', () => openPromptModal());
    document.getElementById('btn-new-note').addEventListener('click', () => openNoteModal());
    document.getElementById('prompts-search').addEventListener('input', renderPrompts);
    document.getElementById('notes-search').addEventListener('input', renderNotes);

    document.querySelectorAll('#prompts-filter-chips .filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        promptsFilter = chip.getAttribute('data-prompt-filter');
        document.querySelectorAll('#prompts-filter-chips .filter-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        renderPrompts();
      });
    });

    document.querySelectorAll('#notes-filter-chips .filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        notesFilter = chip.getAttribute('data-note-filter');
        document.querySelectorAll('#notes-filter-chips .filter-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        renderNotes();
      });
    });

    document.getElementById('form-prompt').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('prompt-id').value;
      const title = document.getElementById('prompt-title').value.trim();
      const category = document.getElementById('prompt-category').value;
      const tag = document.getElementById('prompt-tag').value.trim();
      const body = document.getElementById('prompt-body').value.trim();
      const pinned = document.getElementById('prompt-pinned').checked;
      if (!title || !body) return;
      const now = Date.now();
      if (id) {
        const ex = state.prompts.find((p) => p.id === id);
        if (ex) {
          Object.assign(ex, { title, category, tag, body, pinned, updatedAt: now });
          showToast(t('toastPromptUpdated'));
        }
      } else {
        state.prompts.unshift({ id: `prm_${now}_${Math.floor(Math.random() * 1000)}`, title, category, tag, body, pinned, updatedAt: now });
        showToast(t('toastPromptSaved'));
      }
      saveState();
      closeModal('modal-prompt');
      renderAll();
    });

    document.getElementById('form-note').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('note-id').value;
      const title = document.getElementById('note-title').value.trim();
      const accountName = document.getElementById('note-account').value;
      const body = document.getElementById('note-body').value.trim();
      const pinned = document.getElementById('note-pinned').checked;
      if (!title || !body) return;
      const now = Date.now();
      if (id) {
        const ex = state.notes.find((n) => n.id === id);
        if (ex) {
          Object.assign(ex, { title, accountName, body, pinned, updatedAt: now });
          showToast(t('toastNoteUpdated'));
        }
      } else {
        state.notes.unshift({ id: `note_${now}_${Math.floor(Math.random() * 1000)}`, title, accountName, body, pinned, updatedAt: now });
        showToast(t('toastNoteSaved'));
      }
      saveState();
      closeModal('modal-note');
      renderAll();
    });

    document.getElementById('main-content').addEventListener('click', async (e) => {
      const emptyLib = e.target.closest('[data-empty-lib]');
      if (emptyLib) {
        if (emptyLib.getAttribute('data-empty-lib') === 'prompt') openPromptModal();
        else openNoteModal();
        return;
      }

      const prmBtn = e.target.closest('[data-prompt-action]');
      if (prmBtn) {
        const act = prmBtn.getAttribute('data-prompt-action');
        const id = prmBtn.getAttribute('data-id');
        const prm = state.prompts.find((p) => p.id === id);
        if (!prm) return;
        if (act === 'pin') {
          prm.pinned = !prm.pinned;
          saveState();
          renderPrompts();
        } else if (act === 'copy') {
          try {
            await navigator.clipboard.writeText(prm.body);
            showToast(t('toastCopied'));
          } catch {
            showToast(t('toastCopyFailed'));
          }
        } else if (act === 'edit') {
          openPromptModal(prm);
        } else if (act === 'delete') {
          if (!confirm(t('confirmDeleteOne', { name: prm.title }))) return;
          state.prompts = state.prompts.filter((p) => p.id !== id);
          saveState();
          renderAll();
          showToast(t('toastPromptDeleted'));
        }
        return;
      }

      const noteBtn = e.target.closest('[data-note-action]');
      if (noteBtn) {
        const act = noteBtn.getAttribute('data-note-action');
        const id = noteBtn.getAttribute('data-id');
        const note = state.notes.find((n) => n.id === id);
        if (!note) return;
        if (act === 'pin') {
          note.pinned = !note.pinned;
          saveState();
          renderNotes();
        } else if (act === 'copy') {
          try {
            await navigator.clipboard.writeText(`${note.title}\n\n${note.body}`);
            showToast(t('toastCopied'));
          } catch {
            showToast(t('toastCopyFailed'));
          }
        } else if (act === 'edit') {
          openNoteModal(note);
        } else if (act === 'delete') {
          if (!confirm(t('confirmDeleteOne', { name: note.title }))) return;
          state.notes = state.notes.filter((n) => n.id !== id);
          saveState();
          renderAll();
          showToast(t('toastNoteDeleted'));
        }
      }
    });

    // Backup tab actions
    document.getElementById('btn-export-json').addEventListener('click', () => exportJsonBackup());
    document.getElementById('btn-export-csv').addEventListener('click', exportCsvBackup);
    document.getElementById('import-file-input').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      handleImportFile(file);
      e.target.value = '';
    });
    document.getElementById('btn-copy-json').addEventListener('click', async () => {
      try {
        const payload = JSON.stringify({ version: 2, accounts: state.accounts, prompts: state.prompts, notes: state.notes }, null, 2);
        await navigator.clipboard.writeText(payload);
        showToast(t('toastCopied'));
      } catch {
        showToast(t('toastCopyFailed'));
      }
    });
    document.getElementById('btn-load-sample').addEventListener('click', () => {
      const samples = generateSampleAccounts();
      const existingNames = new Set(state.accounts.map((a) => a.name.toLowerCase()));
      let added = 0;
      samples.forEach((s) => {
        if (!existingNames.has(s.name.toLowerCase())) {
          state.accounts.push(s);
          added++;
        }
      });
      if (added === 0) {
        state.accounts = [...samples, ...state.accounts];
      }
      saveState();
      renderAll();
      showToast(t('toastSampleLoaded'));
    });
    document.getElementById('btn-clear-all').addEventListener('click', () => {
      if (!confirm(t('confirmClearAll'))) return;
      state.accounts = [];
      saveState();
      renderAll();
      showToast(t('toastCleared'));
    });
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  bindEvents();
  setTab(state.activeTab);
  registerServiceWorker();
})();
