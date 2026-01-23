// Auto-generated from Notion export - DO NOT EDIT
import type { Database, DatabaseView, Property, DatabaseItem } from '@/types/database';

const statusProperty: Property = {
  "id": "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e",
  "name": "Status",
  "type": "select",
  "options": [
    {
      "id": "ce133d0a-c401-417f-9a9a-8138cfe96dbe",
      "label": "Done",
      "color": "bg-green-100 text-green-800"
    },
    {
      "id": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "label": "Next",
      "color": "bg-blue-100 text-blue-800"
    }
  ]
};

const categoryProperty: Property = {
  "id": "832fa860-6242-4001-9e23-4e335426ac2a",
  "name": "Category",
  "type": "select",
  "options": [
    {
      "id": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "label": "Usability",
      "color": "bg-gray-100 text-gray-800"
    },
    {
      "id": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "label": "Behavior",
      "color": "bg-red-100 text-red-800"
    },
    {
      "id": "4b435a34-7a49-4625-ace8-92343f79ff0b",
      "label": "Discoverability",
      "color": "bg-orange-100 text-orange-800"
    },
    {
      "id": "e49add6c-618f-4591-b741-ebc67b476f0e",
      "label": "Aesthetics",
      "color": "bg-yellow-100 text-yellow-800"
    }
  ]
};

const priorityProperty: Property = {
  "id": "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913",
  "name": "Priority",
  "type": "select",
  "options": [
    {
      "id": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "label": "High",
      "color": "bg-red-100 text-red-800"
    },
    {
      "id": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "label": "Medium",
      "color": "bg-yellow-100 text-yellow-800"
    },
    {
      "id": "19e55eb3-7fa5-4bb7-8276-bea38407b62c",
      "label": "Low",
      "color": "bg-gray-100 text-gray-800"
    }
  ]
};

const targetGroupProperty: Property = {
  "id": "e4e89302-f710-49af-bc3f-0f628c7266e7",
  "name": "Target Group",
  "type": "multi-select",
  "options": [
    {
      "id": "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
      "label": "Amateur",
      "color": "bg-green-100 text-green-800"
    },
    {
      "id": "258f4878-f4de-4d22-97cb-6bad73235897",
      "label": "Professional",
      "color": "bg-blue-100 text-blue-800"
    }
  ]
};

const platformProperty: Property = {
  "id": "36162a3d-db0a-4753-a6da-d55ea8c4b818",
  "name": "Platform",
  "type": "multi-select",
  "options": [
    {
      "id": "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
      "label": "Android",
      "color": "bg-orange-100 text-orange-800"
    },
    {
      "id": "b8e23ad3-63c8-4cf2-843c-552775dd03f1",
      "label": "iOS",
      "color": "bg-yellow-100 text-yellow-800"
    },
    {
      "id": "8f5e1ff8-51a1-4512-a921-11873e85536e",
      "label": "Web",
      "color": "bg-green-100 text-green-800"
    }
  ]
};

const phase1Property: Property = {
  "id": "2d129e19-d695-4315-ac17-a663e50e452c",
  "name": "Phase 1 Fix",
  "type": "checkbox"
};

const items: Omit<DatabaseItem, 'createdAt' | 'updatedAt'>[] = [
  {
    "id": "ac73cf37-a297-4b37-95ff-b81cca542c7c",
    "name": "Consolidate Inspector bars",
    "content": "<p>Improve Accessability, scannability and discoverability</p>\n<p><em>[Image: image.png]</em></p>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "a1f8cc75-fdfe-4b38-965a-edd0ae622c6d",
    "name": "undo/redo causes videos to reload, crashes sometimes",
    "content": "",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "439bdb1f-7e00-4f9d-8755-a976d689efd9",
    "name": "Dragging and dropping clips in the timeline doesn’t work.",
    "content": "",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "775490b2-9887-4d4d-96a1-ae98c537a4cb",
    "name": "Tapping the Home icon in the upper left closes the editor without confirmation",
    "content": "",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "03f559c7-ccb6-4acc-bc77-bfead131c94c",
    "name": "Timeline snapping is missing",
    "content": "",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "9ce29e47-1032-4bed-b06a-0cf126a9b591",
    "name": "Timeline stutters when two-finger pinch to change zoom level",
    "content": "",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "267ba740-4466-45f2-a33f-88c281db8955",
    "name": "Page overview needs double-tap to open a page. Double-tap is not a common pattern on mobile",
    "content": "<ul><li>Should provide a separate mode for selection (could be toggled redundantly by an edit button or by long-pressing)</li><li>should provide a checkbox to select</li><li>should provide a button on each to edit after clicking once to select</li></ul>\n<p><em>[Image: IMG_7151.PNG]</em></p>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "4b435a34-7a49-4625-ace8-92343f79ff0b",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "6cb6616d-e511-4f95-bd50-d08e873a3411",
    "name": "Undo affects the playhead position",
    "content": "<p>Undo should not change the playhead position. From the user’s perspective, the playback position is a view state, not part of editing.</p>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "ce133d0a-c401-417f-9a9a-8138cfe96dbe",
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "8f5e1ff8-51a1-4512-a921-11873e85536e",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "ec903a26-6ad5-4364-ac0f-166f59197e5b",
    "name": "Indicator in dock missing when filter/adjustments has been applied to a block",
    "content": "",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "dbe76a0f-badd-4d7d-9fea-dcb5bfce2ecf",
    "name": "Canvas: selection corner handles are hard to drag; often recognized as edge drag",
    "content": "<p><em>[Image: image.png]</em></p>\n<p>Dragging a little to high or a little to far to the left would not be interpreted as a corner drag.</p>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "fc83ed38-87d6-49a0-a79e-83bb36153e2a",
    "name": "Adjustments: no easy way to undo/reset most sliders to default values",
    "content": "",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "9a6fda14-39d0-4a7d-801f-714b1f955a50",
    "name": "Larger system font size breaks UI Layout",
    "content": "<p><em>[Image: IMG_7152.PNG]</em></p>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "e49add6c-618f-4591-b741-ebc67b476f0e",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "9ad559a5-9a14-4451-b124-d8ead44a2b0d",
    "name": "Difference between video scene and normal scene is not apparent",
    "content": "<p>Adobe Express has only one type of scene</p>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "4b435a34-7a49-4625-ace8-92343f79ff0b",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "cecacf76-6b0f-4443-8ad8-499c3a47fd95",
    "name": "Dragging assets to timeline",
    "content": "<ul><li>Dragging a video from the asset library to the timeline doesn’t work</li></ul>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "ce133d0a-c401-417f-9a9a-8138cfe96dbe",
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "297d439c-05ea-423f-8250-42961dc08da8",
    "name": "Asset Library “More” needs better label and maybe different count",
    "content": "<ul><li>“More” is misleading if all available items are already visible</li><li>- → Hide?</li><li>“More (8)” looks like there are 8 more, but there are 8 in total</li><li>“More” → “View All”</li></ul>\n<p><em>[Image: image.png]</em></p>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "bdeaa6cd-4803-4743-ae9f-7e2e782d6e4a",
    "name": "Missing Ellipsis Menus",
    "content": "<ul><li>Ellipsis menus could be used in more places as a “visible” context menu trigger</li></ul>\n<p><em>[Image: image.png]</em></p>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "ce133d0a-c401-417f-9a9a-8138cfe96dbe",
      "832fa860-6242-4001-9e23-4e335426ac2a": "4b435a34-7a49-4625-ace8-92343f79ff0b",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "65d19c45-43c2-4022-b5d7-2a925b0deafd",
    "name": "Multi-selection in timeline does not work",
    "content": "<ul><li>Multi-select on canvas is reflected in the timeline, but the blocks cannot be moved together in the timeline</li><li>Multi-selecting is possible by shift-clicking, but drawing a selection frame in the timeline should also be possible for pro users</li></ul>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "ce133d0a-c401-417f-9a9a-8138cfe96dbe",
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "aff49c67-9370-48f7-bce1-fc4d1c4544d8",
    "name": "Labels should have WCAG AA Contrast",
    "content": "<ul><li>Contrast too low for WCAG AA in some places</li></ul>\n<p><em>[Image: image.png]</em></p>\n<p>3.28:1 (<a href=\"https://ux.stackexchange.com/questions/80881/do-disabled-buttons-still-need-to-be-contrast-compliant-for-accessibility\">may or may not be okay for disabled controls</a>)</p>\n<p><em>[Image: image.png]</em></p>\n<p>4.11:1</p>\n<p><em>[Image: image.png]</em></p>\n<strong>Dark theme button active state</strong>\nContrast 3.7:1, should be 4.5:1",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "a3d7b46f-5bdf-45d9-9f07-5c93d3541823",
    "name": "Fonts dropdown not searchable",
    "content": "<ul><li>Can’t search for fonts</li><li>Can’t type font name to jump in list</li></ul>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "ce133d0a-c401-417f-9a9a-8138cfe96dbe",
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "8d031790-2a1e-43f8-824d-90a54896d435",
    "name": "Tooltips missing for dock without labels",
    "content": "<ul><li>Tooltips missing on left sidebar, which is a problem when labels are hidden</li><li>These tooltips should have very short or no delay</li></ul>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "4b435a34-7a49-4625-ace8-92343f79ff0b",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "2c2e958e-4d5d-439d-afb7-f065e3cbae17",
    "name": "Missing Context Menus",
    "content": "<ul><li>Right-clicking anywhere opens browser context menu (the current behavior could be irritating for non-technical users.</li><li>- Experts would expect useful commands for canvas objects</li><li>- Context menus are great for progressive disclosure of advanced features</li></ul>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "4b435a34-7a49-4625-ace8-92343f79ff0b",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "ef80eb02-b35c-4617-a686-92af25cb01e4",
    "name": "Truncated labels are not helpful",
    "content": "<p><em>[Image: image.png]</em></p>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "4a084212-3cbd-44c8-bcf9-93e0bf739a09",
    "name": "Video timeline playhead position",
    "content": "<ul><li>Web video timeline: Mouse down and drag on timeline ruler should set playhead position</li><li>- clicking left of the 0 on the timeline ruler does not set the playhead position (should send to 0)</li><li>- clicking on right of the end on the timeline does not set the playhead position (should set to end time)</li></ul>\n<p><em>[Video: output.mp4]</em></p>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "ce133d0a-c401-417f-9a9a-8138cfe96dbe",
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "bde2baf7-2210-41ec-af9f-6ff8f0ce028d",
    "name": "Multi-editing on canvas",
    "content": "<ul><li>Canvas: Can’t edit the properties of multiple selected items at once</li></ul>\n<p><em>[Image: image.png]</em></p>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "4f983f26-3c1d-41b7-8565-a7d67e93d2d1",
    "name": "Missing Keyboard Shortcuts",
    "content": "<ul><li>CMD + A: Select All</li><li>CMD + X:  Cut</li><li>CMD + D: Duplicate</li><li>CMD + S (opens browser save HTML page dialog)</li></ul>\n<p>(The designers have a full list that should be consulted when we decide to go forward with this.)</p>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "ce133d0a-c401-417f-9a9a-8138cfe96dbe",
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": true
    }
  },
  {
    "id": "1e9f0bef-49f6-4bc3-b5f6-43f2257f7dc3",
    "name": "Animation Options hard to discover",
    "content": "<ul><li>The Animations button is not very discoverable.</li></ul>\n<p><em>[Image: image.png]</em></p>\n<ul><li>“Presets → Select” seems very technical for an amateur</li><li>This may be a strategic issue when prospective clients explore the feature set.</li><li>- It could also be in the canvas menu</li><li>- It could be in the context menu on right-click (on canvas and timeline)</li><li>- It could sit next to the play button in the timeline</li></ul>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "4b435a34-7a49-4625-ace8-92343f79ff0b",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "eefaa389-768c-4a6b-8e4a-27f866f4ae94",
    "name": "Asset Library “More” is hard to see",
    "content": "<ul><li>“More” doesn’t look like a button</li></ul>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "4b435a34-7a49-4625-ace8-92343f79ff0b",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": true
    }
  },
  {
    "id": "953ebeee-d6e7-491d-9746-9647172f0fd3",
    "name": "Dragging between foreground and background in the timeline doesn’t work",
    "content": "",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "8f5e1ff8-51a1-4512-a921-11873e85536e",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "96ec8b57-29a9-4c2f-b29d-0008056dd63d",
    "name": "Tooltips delay shorter",
    "content": "<ul><li>Delay should be shorter</li><li>Delay must be removed and the tooltip must be shown immediately when hovering something else after a tooltip is already shown</li></ul>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "ce133d0a-c401-417f-9a9a-8138cfe96dbe",
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "e38e4eff-a43f-4bbb-9a04-dd1510e49135",
    "name": "Action is in a different part of the UI than the result",
    "content": "<ul><li>Spatial model: When the inspector is configured to appear on the right side UI, panels are sometimes opened on the opposite side of the viewport.</li><li>- Background-Button in the timeline on the left opens panel on the right.</li><li>- Animations button in the inspector on the right opens panel on the left.</li><li>- → Having in-context popovers should be explored and would be less irritating.</li></ul>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "985e060e-654c-4c7c-bbc5-7901c092167b",
    "name": "Preview mode seems unreliable",
    "content": "<ul><li>When in Preview mode</li><li>- You can add assets that will be editable</li><li>- The Background button in the timeline is available in Preview mode, which it shouldn’t be</li></ul>\n<p>→ Preview mode should hide all editing controls</p>\n<ul><li>The preview mode needs more prominent indicators. It locks the interface in a mode but doesn’t provide a highly discoverable way to get out of the mode. Also the sidebar has a welcome text, but should probably have a “it is locked because preview mode” message</li></ul>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "3e64d080-4727-4945-b5a9-f5af9b2b25a1",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "5169a17e-757b-412b-a7ff-e897ce7df50a",
    "name": "Undo with cmd+Z keyboard shortcut while editing text doesn’t work",
    "content": "",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "fdd01ff1-98de-4814-a1e6-1680709685f9",
    "name": "Blue in navigation bar is inconsistent",
    "content": "",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "e49add6c-618f-4591-b741-ebc67b476f0e",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "67005c1c-cb1f-42b5-bd48-03b7e23392c1",
    "name": "Text editing does not feel native",
    "content": "",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "3f5d2adf-1966-4c17-80b2-4343be9b1347",
    "name": "Dock contains too many items to work with horizontal scrolling",
    "content": "<p>Horizontal scrolling is highly inefficient, because only a handful of items are visible at the same time.</p>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "4b435a34-7a49-4625-ace8-92343f79ff0b",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "a86dd34a-1bae-463f-a914-21f6c6bf1fae",
    "name": "Adjustments panel is bland with just a set of sliders",
    "content": "",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "e49add6c-618f-4591-b741-ebc67b476f0e",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "915ec914-ebd7-4227-b23a-6e038c0d7039",
    "name": "Context menu missing",
    "content": "<p>We should explore context menus to make features more discoverable</p>\n<ul><li>Long-press</li><li>Ellipsis menu (e.g. in canvas menu)</li></ul>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "4b435a34-7a49-4625-ace8-92343f79ff0b",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "f66264fb-9291-4356-bfe8-be47579cac63",
    "name": "High latency; Doesn’t feel snappy",
    "content": "<ul><li>Loading the editor</li><li>Undo/redo</li><li>- Expand / Collapse timeline stutters</li></ul>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "ead46b29-d006-43b8-bfb7-ac0dca69eb43",
    "name": "Doesn’t show audio waveforms yet",
    "content": "",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "e49add6c-618f-4591-b741-ebc67b476f0e",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "8346ea40-b233-4f7a-a1ee-e7384c575a26",
    "name": "Some of the dock actions (split, clip) only make sense when the timeline is visible",
    "content": "",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "4b435a34-7a49-4625-ace8-92343f79ff0b",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "9ce45226-64af-4af1-85b5-02cadfec3eae",
    "name": "Page overview should allow drag-and-drop to reorder",
    "content": "<p><em>[Image: IMG_7151.PNG]</em></p>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "4b435a34-7a49-4625-ace8-92343f79ff0b",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "eae26f6d-78d5-484f-abbe-bea62d39fcd1",
    "name": "Line height, paragraph spacing and letter spacing don’t provide any orientation, so it’s hard to set the same value to two different text boxes",
    "content": "<p><em>[Image: Screenshot_20250218-161232.png]</em></p>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "60435b21-4b01-47b4-bcc9-c59311e2ef4b",
    "name": "Chevron should be a Done button",
    "content": "<p>It should have  a primary appearance (tint color/blue) to make it stand out</p>\n<p><em>[Image: image.png]</em></p>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "e88fd5ec-2e3b-4967-9094-5d4aded38c84",
    "name": "Timeline is too complex for basic video editing",
    "content": "<ul><li>Possible improvements</li><li>- A single-track timeline</li><li>- a mini time slider to visualize and jump playback</li></ul>\n<p>See VE.SDK for a simpler solution.</p>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "4498c7e2-43ba-406c-936c-fa8c45bbbd99",
    "name": "Opacity slider gives no feedback, making it hard to set the same value to two different blocks",
    "content": "<p>Only 100% and 0% can be set confidently</p>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "cf935fed-fcc1-4dcc-a4a9-32dabb669a84",
    "name": "Page swiping needs to react more fine-grained to velocity (should feel like in the Photos app)",
    "content": "",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "ce53e2b8-927f-4802-a4b1-3af4ce8017e2",
    "name": "Slider for paragraph spacing doesn’t snap to 0 (it’s impossible to get the default spacing back)",
    "content": "<p><em>[Image: Screenshot_20250218-161232.png]</em></p>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "95314a4e-8f37-43e8-98ae-f214d2c90d08",
    "name": "Asset Library needs more diverse item appearances",
    "content": "<ul><li>Assets in Library all look almost identical across categories. It requires thinking to understand the difference between audio and images, for example</li></ul>\n<p><em>[Image: image.png]</em></p>\n<p><em>[Image: image.png]</em></p>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "a3903ba9-b2d6-44e4-ae41-44e71a527768",
    "name": "Grouping blocks doesn’t work in video scenes",
    "content": "",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "ce133d0a-c401-417f-9a9a-8138cfe96dbe",
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "8f5e1ff8-51a1-4512-a921-11873e85536e",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "22004661-78ed-49b5-8fad-12e1323680ae",
    "name": "Pasting from system clipboard doesn’t work",
    "content": "",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "832fa860-6242-4001-9e23-4e335426ac2a": "4b435a34-7a49-4625-ace8-92343f79ff0b",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "8f5e1ff8-51a1-4512-a921-11873e85536e",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "224e3518-9a80-44ca-b7d9-1ef613665728",
    "name": "Video timeline playback keyboard shortcut not working consistently",
    "content": "<ul><li>Pressing space doesn’t start playback if e.g. animation tile is focused</li></ul>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "b9c82b31-d87a-437f-b221-3d2878b93688",
    "name": "Text Inspector: Slider for letter spacing doesn’t snap to 0 (it’s impossible to get the font’s default spacing back)",
    "content": "<p><em>[Image: Screenshot_20250218-161232.png]</em></p>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "4a02a1d3-2e34-43d0-a518-e97467584bcd",
    "name": "Animations are not previewed",
    "content": "<ul><li>Animations should be previewed on the selected block when hovering the animation in the asset library</li><li>The portion that the fade-in or fade-out would be applied to could be looped as a preview</li></ul>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "ce133d0a-c401-417f-9a9a-8138cfe96dbe",
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "660b5927-4412-4dcc-99fd-227dd1e30b1f",
    "name": "Escape should always exit a mode (e.g. Crop mode)",
    "content": "",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "8ecdbf3c-4124-43d4-a14b-c6bcb391d9d2",
    "name": "Page orientation button looks like a lock",
    "content": "<p><em>[Image: image.png]</em></p>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "f981c235-908c-4945-a6dc-5df3936232af",
    "name": "Canvas jumps on expand / collapse sidebar",
    "content": "<p><em>[Video: jump.mp4]</em></p>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "ce133d0a-c401-417f-9a9a-8138cfe96dbe",
      "832fa860-6242-4001-9e23-4e335426ac2a": "e49add6c-618f-4591-b741-ebc67b476f0e",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "02a7eb64-1bb7-4e51-8097-f9b6b75b6e97",
    "name": "Option-drag should duplicate",
    "content": "<p>Option-dragging a block on canvas while holding the option key should duplicate it and drag the copy.</p>\n<p>This pattern has existed in professional graphic design tools (Adobe suite) and in office tools for broader audiences (Apple Keynote) for may years.</p>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "627ad821-0161-4268-8791-48e001780cfe",
    "name": "Inspector text input behavior does not meet expectations",
    "content": "<ul><li>Entering a value in a text box doesn’t need to live-update the value on the canvas (this is for Pro users; live updating makes sense for</li><li>Escape should restore the previous value of the input box if it was not live-updated</li><li>Enter should finish editing an input box and remove the focus</li><li>- Currently, the canvas is updated on every change. This is especially jarring when resizing page dimensions.</li></ul>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "7075a82b-bcd9-4a2e-a414-848927722ad1",
    "name": "Asset library drag and drop always centered on canvas and the size is unpredictable",
    "content": "<p>When dragging an asset from the library, it is added to the center of the canvas, not where it was dropped</p>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "8411f06a-9399-45cc-8b26-847cd6caf472",
    "name": "“Background” button in timeline is not explicit enough",
    "content": "<ul><li>It’s not clear that this Background button belongs to the scene background</li><li>- Maybe “Page Background” is clearer?</li></ul>\n<p><em>[Image: image.png]</em></p>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "b5e5049f-878b-4d18-880d-a9a442ec40ec",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "f57610a8-e77f-45de-afba-08f45bf28a65",
    "name": "better contextual positioning of page options",
    "content": "<p><em>[Image: image.png]</em></p>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "19e55eb3-7fa5-4bb7-8276-bea38407b62c",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "aebc8c70-f1ad-4468-9faf-7f6ec0ad21f7",
    "name": "Improve timeline drag and drop",
    "content": "<p>When dropping an asset into the timeline currently it is dropped at the playhead position. It would be better ux if the asset would have a preview ghost if it is being dropped straight into the timeline, instead of the canvas.</p>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "19e55eb3-7fa5-4bb7-8276-bea38407b62c",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "81c97864-3c07-4445-b5bf-9ec4f2d1e460",
    "name": "Different Dock Hover",
    "content": "<p>Our dock hover should only hover the icons to save space. Also Hover could include labels for configs where not labels are visible by default.</p>\n<p><em>[Image: image.png]</em></p>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "19e55eb3-7fa5-4bb7-8276-bea38407b62c",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "22c7dd2d-791d-401f-a269-f75ee17000b5",
    "name": "Timeline should be dismissed with an interactive drag",
    "content": "",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "19e55eb3-7fa5-4bb7-8276-bea38407b62c",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "120b2d59-2fd6-45c6-a1d8-2e13de565fb3",
    "name": "Timeline should not show a horizontal scrollbar",
    "content": "",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "e49add6c-618f-4591-b741-ebc67b476f0e",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "19e55eb3-7fa5-4bb7-8276-bea38407b62c",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "7c059f93-54f7-4302-b8f1-b60913529827",
    "name": "Page overview would be easier to understand with a zoom transition",
    "content": "",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "19e55eb3-7fa5-4bb7-8276-bea38407b62c",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "7adfc15d-dc31-4896-90f2-6f1a7f4041f1",
    "name": "Reorder screen: Long-press takes too long to activate",
    "content": "",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "19e55eb3-7fa5-4bb7-8276-bea38407b62c",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "879adbbe-e07e-45e5-9673-f386082f7df9",
    "name": "Canvas menu: all options could be shown at once (like on Android)",
    "content": "",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "4b435a34-7a49-4625-ace8-92343f79ff0b",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "19e55eb3-7fa5-4bb7-8276-bea38407b62c",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "7e0a7b93-a4db-424e-9319-3bff36fe2592",
    "name": "Add Audio button in timeline should be sticky (like on Android)",
    "content": "",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "4b435a34-7a49-4625-ace8-92343f79ff0b",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "19e55eb3-7fa5-4bb7-8276-bea38407b62c",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "ac9fbf0d-4372-4cff-9e23-ed8607bd3b1b",
    "name": "Allow Shift key to keep line horizontal or vertical",
    "content": "",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "832fa860-6242-4001-9e23-4e335426ac2a": "b9a9b507-3953-4837-ae37-c7f1e066f765",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "19e55eb3-7fa5-4bb7-8276-bea38407b62c",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "61624916-e0aa-42a2-b9bc-0931702a3f62",
    "name": "Color Palette: Hex codes should be accepted with or without #",
    "content": "<ul><li>all pasting should trim whitespace and units as well</li></ul>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "ce133d0a-c401-417f-9a9a-8138cfe96dbe",
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "19e55eb3-7fa5-4bb7-8276-bea38407b62c",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "7b9668cf-9fd4-4a5a-8378-e4538a44e418",
    "name": "Display canvas rulers and allow adding guides",
    "content": "<p>Designing multi-page layouts with consistent appearance is hard without having global guides</p>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "19e55eb3-7fa5-4bb7-8276-bea38407b62c",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "0882767c-d980-40bc-8912-13e05c0896d1",
    "name": "CMD + Click should immediately select the deepest item in the hierarchy",
    "content": "",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "ce133d0a-c401-417f-9a9a-8138cfe96dbe",
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "19e55eb3-7fa5-4bb7-8276-bea38407b62c",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "79763aea-7bca-4dc0-b814-cc3424ed19b5",
    "name": "Color palette should allow adding custom colors manually",
    "content": "",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "4b435a34-7a49-4625-ace8-92343f79ff0b",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "19e55eb3-7fa5-4bb7-8276-bea38407b62c",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "d7c252aa-16b1-4435-9c6e-096fcc44bfa1",
    "name": "The Document label can be double-clicked, but renaming doesn’t stick",
    "content": "<p><em>[Image: image.png]</em></p>\n<p>(Maybe a bug in Studio)</p>",
    "properties": {
      "832fa860-6242-4001-9e23-4e335426ac2a": "0cdca7c8-5245-4301-920a-fb0fa94039c1",
      "adc3e4a3-d52c-4bb7-bbb2-477ed08a1913": "19e55eb3-7fa5-4bb7-8276-bea38407b62c",
      "e4e89302-f710-49af-bc3f-0f628c7266e7": [
        "548f1d68-879e-42a2-8e63-ee73fa1c5d91",
        "258f4878-f4de-4d22-97cb-6bad73235897"
      ],
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "8f5e1ff8-51a1-4512-a921-11873e85536e"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "2b44a2f3-4840-47f8-b605-21a293a489c3",
    "name": "Text Style switching Web and Mobile",
    "content": "",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "36162a3d-db0a-4753-a6da-d55ea8c4b818": [
        "dfe4ac25-0973-40f8-98f4-ca91cfd36230",
        "8f5e1ff8-51a1-4512-a921-11873e85536e",
        "b8e23ad3-63c8-4cf2-843c-552775dd03f1"
      ],
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "e77e1c77-8c74-493d-92e6-0a5cc7f99016",
    "name": "Colorpicker default to CMYK as an option",
    "content": "",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "25f7da5b-2815-43dc-813d-4232e2d3c620",
    "name": "Reducing complexity in the video timeline",
    "content": "<p>through UI/UX research and prototyping. Focus on ‘foreground-first’ modes that hide advanced features by default while remaining accessible to power users.</p>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "0a0218e8-a2d3-4963-b155-63cca478b02b",
    "name": "X-Y Axis Controls",
    "content": "<p>Intuitive 2D coordinate controls for effect parameters (blur focal points, shadow offsets)</p>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "87fd34b5-f84f-4233-a901-f0b1880b9f7c",
    "name": "Slider with Number Input",
    "content": "<p>Combined slider and numeric input for continuous value ranges</p>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "03b3db78-d46e-4ef9-99bd-38156dcac0c1",
    "name": "Text Font Picker/Chooser",
    "content": "",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "eb890904-5835-4c5e-925a-d7bee0b02912",
    "name": "Core UI Components",
    "content": "<p>Outline Buttons, icon-focused Hover logic</p>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "242ad3b8-2e0b-4570-aa78-1b9d3963fb6c",
    "name": "Inspector Bar Consolidation",
    "content": "<p>Grouping related controls into logical dropdowns (e.g., Appearance)</p>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "08c336ce-746d-4ee2-ac1f-e81b358ef315",
    "name": "Updated Color/Fill Panel",
    "content": "",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "fddabd4b-8bca-4bb1-b6ae-171192a9073d",
    "name": "Layer Thumbnails",
    "content": "<p>Compact layer panel with block previews for quick selection and reordering</p>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "55903cbd-0652-4e1f-be8c-81f92e2d0dca",
    "name": "UI for Shape Selection",
    "content": "<p>Shape picker aligned with Fill/Color panel logic</p>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "56160c03-0cfc-44bd-ae69-f9828cf5ba27",
    "name": "Crop UI Enhancements",
    "content": "<p>Portrait/landscape toggles, ‘Original’ ratio locking, focus-retaining resizing</p>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "70313fde-66b5-410b-9692-d13c1d8ce7a1",
    "name": "Tabs for Panels",
    "content": "<p>Tabbed navigation for inspector panels (Animation IN/OUT/LOOP sections)</p>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "5ae2be70-d54d-4293-aedf-992a7ab38db2",
    "name": "Text Editing UI Enhancements",
    "content": "<p>Task-oriented sheets for Font, Size, Color, and Format to reduce cognitive load</p>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "ba4d290b-a978-43ab-96a4-408b09793c3e",
    "name": "Color Gradients",
    "content": "<p>Gradient presets as library assets</p>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  },
  {
    "id": "71bcc246-dddf-4f63-8e3b-a91c9877182e",
    "name": "Toggle Switches & Steppers",
    "content": "<p>Precision input controls for fine-tuning values (opacity, scale, timing)</p>",
    "properties": {
      "c1da8b19-e2ed-4234-ac3f-4dbe40894e1e": "e0cafb84-d2da-4afd-b4f9-55fdb317ab84",
      "2d129e19-d695-4315-ac17-a663e50e452c": false
    }
  }
];

export function createImportedDatabase(): Database {
  const properties = [statusProperty, categoryProperty, priorityProperty, targetGroupProperty, platformProperty, phase1Property];
  const defaultViewId = crypto.randomUUID();
  const defaultView: DatabaseView = {
    id: defaultViewId,
    name: 'All Items',
    filters: [],
    sorts: [],
    groupBy: null,
    columnOrder: ['name', ...properties.map(p => p.id)],
  };
  return {
    id: 'a5728b09-8dcc-4066-95bd-dd692b64f1c8',
    name: 'The Ultimate UI/UX Issue List',
    description: 'A Notion-like database table. Add items, properties, filter, sort, and group your data.',
    properties,
    items: items.map(item => ({
      ...item,
      createdAt: new Date(),
      updatedAt: new Date(),
    })),
    views: [defaultView],
    activeViewId: defaultViewId,
    nameColumnLabel: 'Name',
    columnWidths: {},
    backupGistId: null,
  };
}
