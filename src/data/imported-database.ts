// Auto-generated from Notion export - DO NOT EDIT
import type { Database, Property, DatabaseItem } from '@/types/database';

const statusProperty: Property = {
  "id": "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c",
  "name": "Status",
  "type": "select",
  "options": [
    {
      "id": "0316cc26-2fe0-46c1-95d7-400caab31020",
      "label": "Done",
      "color": "bg-green-100 text-green-800"
    },
    {
      "id": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "label": "Next",
      "color": "bg-blue-100 text-blue-800"
    }
  ]
};

const categoryProperty: Property = {
  "id": "8fd235ce-e4ad-4200-befe-d1cde3e563aa",
  "name": "Category",
  "type": "select",
  "options": [
    {
      "id": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "label": "Usability",
      "color": "bg-gray-100 text-gray-800"
    },
    {
      "id": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "label": "Behavior",
      "color": "bg-red-100 text-red-800"
    },
    {
      "id": "ca64cfcc-cdaf-4b6d-8dc9-bdcaf88e0c27",
      "label": "Discoverability",
      "color": "bg-orange-100 text-orange-800"
    },
    {
      "id": "994c5f74-188f-45f9-8570-36eb46fc1812",
      "label": "Aesthetics",
      "color": "bg-yellow-100 text-yellow-800"
    }
  ]
};

const priorityProperty: Property = {
  "id": "339c889f-df4c-4db0-aa5d-7f548a37bb0a",
  "name": "Priority",
  "type": "select",
  "options": [
    {
      "id": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "label": "High",
      "color": "bg-red-100 text-red-800"
    },
    {
      "id": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "label": "Medium",
      "color": "bg-yellow-100 text-yellow-800"
    },
    {
      "id": "5602d8d2-4ed7-4f02-8469-a1da1c93e8b5",
      "label": "Low",
      "color": "bg-gray-100 text-gray-800"
    }
  ]
};

const targetGroupProperty: Property = {
  "id": "478b9c4d-a1d7-466b-af51-9062167f3ccf",
  "name": "Target Group",
  "type": "multi-select",
  "options": [
    {
      "id": "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
      "label": "Amateur",
      "color": "bg-green-100 text-green-800"
    },
    {
      "id": "b806c720-57d5-40ce-8870-73ad73deb852",
      "label": "Professional",
      "color": "bg-blue-100 text-blue-800"
    }
  ]
};

const platformProperty: Property = {
  "id": "c46146f7-b697-4008-becc-f1bd865aae8b",
  "name": "Platform",
  "type": "multi-select",
  "options": [
    {
      "id": "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
      "label": "Android",
      "color": "bg-orange-100 text-orange-800"
    },
    {
      "id": "53760caa-36d8-4f3e-8f2b-5267a5923b5c",
      "label": "iOS",
      "color": "bg-yellow-100 text-yellow-800"
    },
    {
      "id": "1c768348-44e2-457d-a138-5e8e7261f85e",
      "label": "Web",
      "color": "bg-green-100 text-green-800"
    }
  ]
};

const phase1Property: Property = {
  "id": "7363056f-f3b1-41e0-9f9e-becd5d87ad38",
  "name": "Phase 1 Fix",
  "type": "checkbox"
};

const items: Omit<DatabaseItem, 'createdAt' | 'updatedAt'>[] = [
  {
    "id": "549beea7-7b28-4b61-b174-d90da47739c2",
    "name": "Consolidate Inspector bars",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Priority: High<br>Select: Usability<br>Target group: Amateur, Professional</p>\n<p>Improve Accessability, scannability and discoverability</p>\n<p><em>[Image: image.png]</em></p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "3f4ca14b-8945-4130-9961-0371530f6edd",
    "name": "undo/redo causes videos to reload, crashes sometimes",
    "content": "",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "e64cf4b5-0dee-4f67-b440-bb353d5d0459",
    "name": "Dragging and dropping clips in the timeline doesn’t work.",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, iOS<br>Priority: High<br>Select: Behavior<br>Target group: Amateur, Professional</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "15a9896f-7983-41ac-87d6-198210d24c78",
    "name": "Tapping the Home icon in the upper left closes the editor without confirmation",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: iOS<br>Priority: High<br>Select: Usability<br>Target group: Amateur, Professional</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "318ccdf4-a549-4f10-90b2-2bcb01ccae5f",
    "name": "Timeline snapping is missing",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android<br>Priority: High<br>Select: Behavior<br>Target group: Amateur, Professional</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "5fd2708c-bee1-49a3-b23e-acaf9833db6c",
    "name": "Timeline stutters when two-finger pinch to change zoom level",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android<br>Priority: High<br>Select: Behavior<br>Target group: Amateur, Professional</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "8133a6ab-29b1-48ca-be5d-b69efab42084",
    "name": "Page overview needs double-tap to open a page. Double-tap is not a common pattern on mobile",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, iOS<br>Priority: High<br>Select: Discoverability<br>Target group: Amateur, Professional</p>\n<ul><li>Should provide a separate mode for selection (could be toggled redundantly by an edit button or by long-pressing)</li><li>should provide a checkbox to select</li><li>should provide a button on each to edit after clicking once to select</li></ul>\n<p><em>[Image: IMG_7151.PNG]</em></p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "ca64cfcc-cdaf-4b6d-8dc9-bdcaf88e0c27",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "fd6eba9d-9533-4bc4-b73c-9bb41c4c76ee",
    "name": "Undo affects the playhead position",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, Web, iOS<br>Priority: High<br>Select: Behavior<br>Status: Done<br>Target group: Amateur, Professional</p>\n<p>Undo should not change the playhead position. From the user’s perspective, the playback position is a view state, not part of editing.</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "0316cc26-2fe0-46c1-95d7-400caab31020",
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "1c768348-44e2-457d-a138-5e8e7261f85e",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "1af30cd3-0fd7-49dc-8574-cf9e38141054",
    "name": "Indicator in dock missing when filter/adjustments has been applied to a block",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, iOS<br>Priority: High<br>Select: Usability<br>Target group: Amateur, Professional</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "5c936606-337f-415a-95d7-e80e1b866d3b",
    "name": "Canvas: selection corner handles are hard to drag; often recognized as edge drag",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, iOS<br>Priority: High<br>Select: Behavior<br>Target group: Amateur, Professional</p>\n<p><em>[Image: image.png]</em></p>\n<p>Dragging a little to high or a little to far to the left would not be interpreted as a corner drag.</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "1d7c9aea-75ba-4003-a8d9-31eff818bebd",
    "name": "Adjustments: no easy way to undo/reset most sliders to default values",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, iOS<br>Priority: High<br>Select: Usability<br>Target group: Amateur, Professional</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "5365794a-4cf1-40c3-8384-981647dca4a9",
    "name": "Larger system font size breaks UI Layout",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, iOS<br>Priority: High<br>Select: Aesthetics<br>Target group: Amateur, Professional</p>\n<p><em>[Image: IMG_7152.PNG]</em></p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "994c5f74-188f-45f9-8570-36eb46fc1812",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "bc9a6cb1-c90b-49b0-aafb-722d5934a353",
    "name": "Difference between video scene and normal scene is not apparent",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: High<br>Select: Discoverability<br>Target group: Amateur</p>\n<p>Adobe Express has only one type of scene</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "ca64cfcc-cdaf-4b6d-8dc9-bdcaf88e0c27",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "27e7907e-9ed1-4c2c-a67e-5123744a62bf",
    "name": "Dragging assets to timeline",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: High<br>Select: Behavior<br>Status: Done<br>Target group: Amateur, Professional</p>\n<ul><li>Dragging a video from the asset library to the timeline doesn’t work</li></ul>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "0316cc26-2fe0-46c1-95d7-400caab31020",
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "bb57955a-5553-41c1-abc8-a659d16e160a",
    "name": "Asset Library “More” needs better label and maybe different count",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: High<br>Select: Usability<br>Target group: Amateur, Professional</p>\n<ul><li>“More” is misleading if all available items are already visible</li><li>- → Hide?</li><li>“More (8)” looks like there are 8 more, but there are 8 in total</li><li>“More” → “View All”</li></ul>\n<p><em>[Image: image.png]</em></p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "ef0e0835-6a14-4219-9858-44bba3724e89",
    "name": "Missing Ellipsis Menus",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: High<br>Select: Discoverability<br>Status: Done<br>Target group: Amateur</p>\n<ul><li>Ellipsis menus could be used in more places as a “visible” context menu trigger</li></ul>\n<p><em>[Image: image.png]</em></p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "0316cc26-2fe0-46c1-95d7-400caab31020",
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "ca64cfcc-cdaf-4b6d-8dc9-bdcaf88e0c27",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "dfd55ebe-eacf-49c7-84a4-ebf5b040f9f9",
    "name": "Multi-selection in timeline does not work",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: High<br>Select: Behavior<br>Status: Done<br>Target group: Professional</p>\n<ul><li>Multi-select on canvas is reflected in the timeline, but the blocks cannot be moved together in the timeline</li><li>Multi-selecting is possible by shift-clicking, but drawing a selection frame in the timeline should also be possible for pro users</li></ul>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "0316cc26-2fe0-46c1-95d7-400caab31020",
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "7516452f-5418-4028-94f1-28766040a1d1",
    "name": "Labels should have WCAG AA Contrast",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: High<br>Select: Usability<br>Target group: Amateur, Professional</p>\n<ul><li>Contrast too low for WCAG AA in some places</li></ul>\n<p><em>[Image: image.png]</em></p>\n<p>3.28:1 (<a href=\"https://ux.stackexchange.com/questions/80881/do-disabled-buttons-still-need-to-be-contrast-compliant-for-accessibility\">may or may not be okay for disabled controls</a>)</p>\n<p><em>[Image: image.png]</em></p>\n<p>4.11:1</p>\n<p><em>[Image: image.png]</em></p>\n<strong>Dark theme button active state</strong>\nContrast 3.7:1, should be 4.5:1",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "d42acb65-453c-4ad4-85ee-6dd14aaec716",
    "name": "Fonts dropdown not searchable",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: High<br>Select: Usability<br>Status: Done<br>Target group: Professional</p>\n<ul><li>Can’t search for fonts</li><li>Can’t type font name to jump in list</li></ul>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "0316cc26-2fe0-46c1-95d7-400caab31020",
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "421dad32-940e-46e7-a3c1-502c487321d8",
    "name": "Tooltips missing for dock without labels",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: High<br>Select: Discoverability<br>Target group: Amateur, Professional</p>\n<ul><li>Tooltips missing on left sidebar, which is a problem when labels are hidden</li><li>These tooltips should have very short or no delay</li></ul>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "ca64cfcc-cdaf-4b6d-8dc9-bdcaf88e0c27",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "f279e4b3-12ce-42d4-8d24-30df3161ad00",
    "name": "Missing Context Menus",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: High<br>Select: Discoverability<br>Target group: Amateur, Professional</p>\n<ul><li>Right-clicking anywhere opens browser context menu (the current behavior could be irritating for non-technical users.</li><li>- Experts would expect useful commands for canvas objects</li><li>- Context menus are great for progressive disclosure of advanced features</li></ul>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "ca64cfcc-cdaf-4b6d-8dc9-bdcaf88e0c27",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "3caca229-8e62-46d2-9883-2154a55f40ce",
    "name": "Truncated labels are not helpful",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: High<br>Select: Usability<br>Target group: Amateur, Professional</p>\n<p><em>[Image: image.png]</em></p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "d62b36e4-34c8-4ef6-81ae-bfa979aad1b5",
    "name": "Video timeline playhead position",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: High<br>Select: Behavior<br>Status: Done<br>Target group: Amateur, Professional</p>\n<ul><li>Web video timeline: Mouse down and drag on timeline ruler should set playhead position</li><li>- clicking left of the 0 on the timeline ruler does not set the playhead position (should send to 0)</li><li>- clicking on right of the end on the timeline does not set the playhead position (should set to end time)</li></ul>\n<p><em>[Video: output.mp4]</em></p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "0316cc26-2fe0-46c1-95d7-400caab31020",
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "425ca99a-bf8a-4c7d-9f33-65d9abd48b69",
    "name": "Multi-editing on canvas",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: High<br>Select: Behavior<br>Status: Next<br>Target group: Professional</p>\n<ul><li>Canvas: Can’t edit the properties of multiple selected items at once</li></ul>\n<p><em>[Image: image.png]</em></p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "d0492286-e378-4287-ae80-92f0430720e0",
    "name": "Missing Keyboard Shortcuts",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: Yes<br>Platform: Web<br>Priority: High<br>Select: Usability<br>Status: Done<br>Target group: Professional</p>\n<ul><li>CMD + A: Select All</li><li>CMD + X:  Cut</li><li>CMD + D: Duplicate</li><li>CMD + S (opens browser save HTML page dialog)</li></ul>\n<p>(The designers have a full list that should be consulted when we decide to go forward with this.)</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "0316cc26-2fe0-46c1-95d7-400caab31020",
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": true
    }
  },
  {
    "id": "1133981d-4731-49d5-97f8-6d9435403d14",
    "name": "Animation Options hard to discover",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: High<br>Select: Discoverability<br>Target group: Amateur</p>\n<ul><li>The Animations button is not very discoverable.</li></ul>\n<p><em>[Image: image.png]</em></p>\n<ul><li>“Presets → Select” seems very technical for an amateur</li><li>This may be a strategic issue when prospective clients explore the feature set.</li><li>- It could also be in the canvas menu</li><li>- It could be in the context menu on right-click (on canvas and timeline)</li><li>- It could sit next to the play button in the timeline</li></ul>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "ca64cfcc-cdaf-4b6d-8dc9-bdcaf88e0c27",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "0a93dafa-d4cb-4456-8a77-6acc9ea0f681",
    "name": "Asset Library “More” is hard to see",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: Yes<br>Platform: Web<br>Priority: High<br>Select: Discoverability<br>Target group: Amateur, Professional</p>\n<ul><li>“More” doesn’t look like a button</li></ul>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "ca64cfcc-cdaf-4b6d-8dc9-bdcaf88e0c27",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": true
    }
  },
  {
    "id": "6cc6fa50-ab02-455b-bdb1-c13043565ed4",
    "name": "Dragging between foreground and background in the timeline doesn’t work",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, Web, iOS<br>Priority: High<br>Select: Behavior<br>Target group: Amateur, Professional</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "1c768348-44e2-457d-a138-5e8e7261f85e",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "2dbc16f4-b88e-4be9-a896-dc12456c14fa",
    "name": "Tooltips delay shorter",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: High<br>Select: Usability<br>Status: Done<br>Target group: Amateur, Professional</p>\n<ul><li>Delay should be shorter</li><li>Delay must be removed and the tooltip must be shown immediately when hovering something else after a tooltip is already shown</li></ul>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "0316cc26-2fe0-46c1-95d7-400caab31020",
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "b7e72e1c-0fda-47fc-88c7-88bf106def40",
    "name": "Action is in a different part of the UI than the result",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: High<br>Select: Usability<br>Target group: Amateur</p>\n<ul><li>Spatial model: When the inspector is configured to appear on the right side UI, panels are sometimes opened on the opposite side of the viewport.</li><li>- Background-Button in the timeline on the left opens panel on the right.</li><li>- Animations button in the inspector on the right opens panel on the left.</li><li>- → Having in-context popovers should be explored and would be less irritating.</li></ul>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "e61da440-8623-47f7-ab73-d24d30842f14",
    "name": "Preview mode seems unreliable",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: High<br>Select: Behavior<br>Target group: Amateur, Professional</p>\n<ul><li>When in Preview mode</li><li>- You can add assets that will be editable</li><li>- The Background button in the timeline is available in Preview mode, which it shouldn’t be</li></ul>\n<p>→ Preview mode should hide all editing controls</p>\n<ul><li>The preview mode needs more prominent indicators. It locks the interface in a mode but doesn’t provide a highly discoverable way to get out of the mode. Also the sidebar has a welcome text, but should probably have a “it is locked because preview mode” message</li></ul>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "38b8ee41-4591-4f2f-bbdf-0951d56ccc5b",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "146a8405-cd71-4c26-9df7-6ad9f12e23ea",
    "name": "Undo with cmd+Z keyboard shortcut while editing text doesn’t work",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: Medium<br>Select: Behavior<br>Target group: Professional</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "8cc9b350-ed47-47b7-924f-c22f329b4c4e",
    "name": "Blue in navigation bar is inconsistent",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: iOS<br>Priority: Medium<br>Select: Aesthetics<br>Target group: Amateur, Professional</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "994c5f74-188f-45f9-8570-36eb46fc1812",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "0c4fe512-d08f-4f4e-a717-8408a881e477",
    "name": "Text editing does not feel native",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android<br>Priority: Medium<br>Select: Usability<br>Target group: Amateur, Professional</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "3e8a0c9f-51b6-4cf8-af4f-5184545891a8",
    "name": "Dock contains too many items to work with horizontal scrolling",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, iOS<br>Priority: Medium<br>Select: Discoverability<br>Target group: Amateur, Professional</p>\n<p>Horizontal scrolling is highly inefficient, because only a handful of items are visible at the same time.</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "ca64cfcc-cdaf-4b6d-8dc9-bdcaf88e0c27",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "773188b6-f159-4fc6-9b60-8c03401d8541",
    "name": "Adjustments panel is bland with just a set of sliders",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, iOS<br>Priority: Medium<br>Select: Aesthetics<br>Target group: Amateur, Professional</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "994c5f74-188f-45f9-8570-36eb46fc1812",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "7ec1cefa-1f0f-43df-a5ae-d0562ad5192f",
    "name": "Context menu missing",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, iOS<br>Priority: Medium<br>Select: Discoverability<br>Target group: Amateur, Professional</p>\n<p>We should explore context menus to make features more discoverable</p>\n<ul><li>Long-press</li><li>Ellipsis menu (e.g. in canvas menu)</li></ul>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "ca64cfcc-cdaf-4b6d-8dc9-bdcaf88e0c27",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "7727b575-ef42-4f2d-aa81-b1a7dd6dfb87",
    "name": "High latency; Doesn’t feel snappy",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, iOS<br>Priority: Medium<br>Select: Behavior<br>Target group: Amateur, Professional</p>\n<ul><li>Loading the editor</li><li>Undo/redo</li><li>- Expand / Collapse timeline stutters</li></ul>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "470ad96b-cf54-4123-a488-64d4133f7a75",
    "name": "Doesn’t show audio waveforms yet",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android<br>Priority: Medium<br>Select: Aesthetics<br>Target group: Amateur, Professional</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "994c5f74-188f-45f9-8570-36eb46fc1812",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "f6df748c-fe60-457d-bb1e-a9424cfb9ef4",
    "name": "Some of the dock actions (split, clip) only make sense when the timeline is visible",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, iOS<br>Priority: Medium<br>Select: Discoverability<br>Target group: Amateur</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "ca64cfcc-cdaf-4b6d-8dc9-bdcaf88e0c27",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "c8a72f79-3204-4b1a-a3c0-cf811fdddee7",
    "name": "Page overview should allow drag-and-drop to reorder",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android<br>Priority: Medium<br>Select: Discoverability<br>Target group: Amateur, Professional</p>\n<p><em>[Image: IMG_7151.PNG]</em></p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "ca64cfcc-cdaf-4b6d-8dc9-bdcaf88e0c27",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "ca9985bd-01e7-48f5-afbb-e15d239a6467",
    "name": "Line height, paragraph spacing and letter spacing don’t provide any orientation, so it’s hard to set the same value to two different text boxes",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, iOS<br>Priority: Medium<br>Select: Usability<br>Target group: Professional</p>\n<p><em>[Image: Screenshot_20250218-161232.png]</em></p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "218aa0d3-8249-4c32-ae76-59d8b4a3235a",
    "name": "Chevron should be a Done button",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, iOS<br>Priority: Medium<br>Select: Usability<br>Target group: Amateur</p>\n<p>It should have  a primary appearance (tint color/blue) to make it stand out</p>\n<p><em>[Image: image.png]</em></p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "b4bbae25-5a58-4d57-95b1-8c5ce86bdead",
    "name": "Timeline is too complex for basic video editing",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, iOS<br>Priority: Medium<br>Select: Usability<br>Target group: Amateur</p>\n<ul><li>Possible improvements</li><li>- A single-track timeline</li><li>- a mini time slider to visualize and jump playback</li></ul>\n<p>See VE.SDK for a simpler solution.</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "a3c2a281-4f5b-4c28-bf00-c3de44e53ca0",
    "name": "Opacity slider gives no feedback, making it hard to set the same value to two different blocks",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, iOS<br>Priority: Medium<br>Select: Usability<br>Target group: Professional</p>\n<p>Only 100% and 0% can be set confidently</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "b4c2d415-cf2e-4bd0-8806-7e9576b6c2d0",
    "name": "Page swiping needs to react more fine-grained to velocity (should feel like in the Photos app)",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: iOS<br>Priority: Medium<br>Select: Behavior<br>Target group: Amateur, Professional</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "f72ff887-4243-4443-aa90-9b5b4bc80767",
    "name": "Slider for paragraph spacing doesn’t snap to 0 (it’s impossible to get the default spacing back)",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, iOS<br>Priority: Medium<br>Select: Usability<br>Target group: Professional</p>\n<p><em>[Image: Screenshot_20250218-161232.png]</em></p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "e21d4e91-75ce-442d-b4e2-df877ca85041",
    "name": "Asset Library needs more diverse item appearances",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: Medium<br>Select: Usability<br>Target group: Amateur</p>\n<ul><li>Assets in Library all look almost identical across categories. It requires thinking to understand the difference between audio and images, for example</li></ul>\n<p><em>[Image: image.png]</em></p>\n<p><em>[Image: image.png]</em></p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "9e52a423-668d-4220-8fb3-9361ca924cf2",
    "name": "Grouping blocks doesn’t work in video scenes",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, Web, iOS<br>Priority: Medium<br>Select: Behavior<br>Status: Done<br>Target group: Professional</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "0316cc26-2fe0-46c1-95d7-400caab31020",
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "1c768348-44e2-457d-a138-5e8e7261f85e",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "215ed2fe-080c-415d-af15-986e2e950c3a",
    "name": "Pasting from system clipboard doesn’t work",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, Web, iOS<br>Priority: Medium<br>Select: Discoverability<br>Status: Next<br>Target group: Amateur, Professional</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "ca64cfcc-cdaf-4b6d-8dc9-bdcaf88e0c27",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "1c768348-44e2-457d-a138-5e8e7261f85e",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "1b6f64a9-b625-45b4-9b6d-7a89762b227c",
    "name": "Video timeline playback keyboard shortcut not working consistently",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: Medium<br>Select: Behavior<br>Status: Next<br>Target group: Professional</p>\n<ul><li>Pressing space doesn’t start playback if e.g. animation tile is focused</li></ul>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "2763cdb7-bc06-40c7-b5fd-05a68a064341",
    "name": "Text Inspector: Slider for letter spacing doesn’t snap to 0 (it’s impossible to get the font’s default spacing back)",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, iOS<br>Priority: Medium<br>Select: Usability<br>Target group: Professional</p>\n<p><em>[Image: Screenshot_20250218-161232.png]</em></p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "5bd3006c-8d64-4667-82e6-344b6195d632",
    "name": "Animations are not previewed",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: Medium<br>Select: Behavior<br>Status: Done<br>Target group: Amateur, Professional</p>\n<ul><li>Animations should be previewed on the selected block when hovering the animation in the asset library</li><li>The portion that the fade-in or fade-out would be applied to could be looped as a preview</li></ul>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "0316cc26-2fe0-46c1-95d7-400caab31020",
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "444ea43e-a44f-4d0b-b9d1-c96abfcafcdd",
    "name": "Escape should always exit a mode (e.g. Crop mode)",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: Medium<br>Select: Behavior<br>Status: Next<br>Target group: Professional</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "f90cdbd7-678d-4e98-9a14-4e14262eefe6",
    "name": "Page orientation button looks like a lock",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: Medium<br>Select: Usability<br>Status: Next<br>Target group: Amateur, Professional</p>\n<p><em>[Image: image.png]</em></p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "c6facb01-3a7d-41dc-acb9-f52123769f99",
    "name": "Canvas jumps on expand / collapse sidebar",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: Medium<br>Select: Aesthetics<br>Status: Done<br>Target group: Amateur, Professional</p>\n<p><em>[Video: jump.mp4]</em></p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "0316cc26-2fe0-46c1-95d7-400caab31020",
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "994c5f74-188f-45f9-8570-36eb46fc1812",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "8ed05a08-5a04-4648-9692-f772c81f79cc",
    "name": "Option-drag should duplicate",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: Medium<br>Select: Usability<br>Status: Next<br>Target group: Professional</p>\n<p>Option-dragging a block on canvas while holding the option key should duplicate it and drag the copy.</p>\n<p>This pattern has existed in professional graphic design tools (Adobe suite) and in office tools for broader audiences (Apple Keynote) for may years.</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "4b4f14fb-36a9-4426-8d2c-cbe3f7fa5d27",
    "name": "Inspector text input behavior does not meet expectations",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: Medium<br>Select: Behavior<br>Status: Next<br>Target group: Professional</p>\n<ul><li>Entering a value in a text box doesn’t need to live-update the value on the canvas (this is for Pro users; live updating makes sense for</li><li>Escape should restore the previous value of the input box if it was not live-updated</li><li>Enter should finish editing an input box and remove the focus</li><li>- Currently, the canvas is updated on every change. This is especially jarring when resizing page dimensions.</li></ul>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "0c38a117-09c0-43d2-bf9d-197e50c6f0f3",
    "name": "Asset library drag and drop always centered on canvas and the size is unpredictable",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: Medium<br>Select: Behavior<br>Status: Next<br>Target group: Amateur, Professional</p>\n<p>When dragging an asset from the library, it is added to the center of the canvas, not where it was dropped</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "18954978-1f4d-48d2-8db6-45a6809e0003",
    "name": "“Background” button in timeline is not explicit enough",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: Medium<br>Select: Usability<br>Target group: Amateur, Professional</p>\n<ul><li>It’s not clear that this Background button belongs to the scene background</li><li>- Maybe “Page Background” is clearer?</li></ul>\n<p><em>[Image: image.png]</em></p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "e388dfbc-56ee-4b82-ae25-79615c999c7c",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "968ea7c1-0284-458c-9575-8f61f69ac104",
    "name": "better contextual positioning of page options",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: Low<br>Select: Usability<br>Target group: Amateur, Professional</p>\n<p><em>[Image: image.png]</em></p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "5602d8d2-4ed7-4f02-8469-a1da1c93e8b5",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "827fba43-da76-4ad7-98c3-7aca2050d856",
    "name": "Improve timeline drag and drop",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: Low<br>Select: Usability<br>Target group: Amateur, Professional</p>\n<p>When dropping an asset into the timeline currently it is dropped at the playhead position. It would be better ux if the asset would have a preview ghost if it is being dropped straight into the timeline, instead of the canvas.</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "5602d8d2-4ed7-4f02-8469-a1da1c93e8b5",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "86cf4b0c-20c5-492b-98f5-d4531422a201",
    "name": "Different Dock Hover",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: Low<br>Select: Behavior<br>Target group: Amateur, Professional</p>\n<p>Our dock hover should only hover the icons to save space. Also Hover could include labels for configs where not labels are visible by default.</p>\n<p><em>[Image: image.png]</em></p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "5602d8d2-4ed7-4f02-8469-a1da1c93e8b5",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "adcd1d48-e371-4107-ac07-96709e3b6e24",
    "name": "Timeline should be dismissed with an interactive drag",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, iOS<br>Priority: Low<br>Select: Behavior<br>Target group: Amateur, Professional</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "5602d8d2-4ed7-4f02-8469-a1da1c93e8b5",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "ae9018a6-9937-4ae3-87da-40e588199736",
    "name": "Timeline should not show a horizontal scrollbar",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android<br>Priority: Low<br>Select: Aesthetics<br>Target group: Amateur, Professional</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "994c5f74-188f-45f9-8570-36eb46fc1812",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "5602d8d2-4ed7-4f02-8469-a1da1c93e8b5",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "b64e4842-070b-4694-84ef-8ef0cf2a1a5c",
    "name": "Page overview would be easier to understand with a zoom transition",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, iOS<br>Priority: Low<br>Select: Behavior<br>Target group: Amateur</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "5602d8d2-4ed7-4f02-8469-a1da1c93e8b5",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "d75334f4-513f-4a46-929b-dfd502c596d9",
    "name": "Reorder screen: Long-press takes too long to activate",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: iOS<br>Priority: Low<br>Select: Behavior<br>Target group: Amateur, Professional</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "5602d8d2-4ed7-4f02-8469-a1da1c93e8b5",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "174902b7-e63a-4f91-b692-6af8a126115d",
    "name": "Canvas menu: all options could be shown at once (like on Android)",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: iOS<br>Priority: Low<br>Select: Discoverability<br>Target group: Amateur, Professional</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "ca64cfcc-cdaf-4b6d-8dc9-bdcaf88e0c27",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "5602d8d2-4ed7-4f02-8469-a1da1c93e8b5",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "d257322f-aebe-4a87-87c8-17ea2d2eb96a",
    "name": "Add Audio button in timeline should be sticky (like on Android)",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: iOS<br>Priority: Low<br>Select: Discoverability<br>Target group: Amateur</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "ca64cfcc-cdaf-4b6d-8dc9-bdcaf88e0c27",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "5602d8d2-4ed7-4f02-8469-a1da1c93e8b5",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "f3f932c8-733f-40f3-9a2b-6d2ff8b845fb",
    "name": "Allow Shift key to keep line horizontal or vertical",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: Low<br>Select: Behavior<br>Status: Next<br>Target group: Professional</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "db130acd-5139-402e-93f9-fc4ddd8dfa6d",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "5602d8d2-4ed7-4f02-8469-a1da1c93e8b5",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "6e5a621a-8536-450f-8376-2c60eee2f5dc",
    "name": "Color Palette: Hex codes should be accepted with or without #",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: Low<br>Select: Usability<br>Status: Done<br>Target group: Professional</p>\n<ul><li>all pasting should trim whitespace and units as well</li></ul>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "0316cc26-2fe0-46c1-95d7-400caab31020",
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "5602d8d2-4ed7-4f02-8469-a1da1c93e8b5",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "6e95e0e4-3c93-46ca-a533-a0e2d548f0e1",
    "name": "Display canvas rulers and allow adding guides",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: Low<br>Select: Usability<br>Target group: Professional</p>\n<p>Designing multi-page layouts with consistent appearance is hard without having global guides</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "5602d8d2-4ed7-4f02-8469-a1da1c93e8b5",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "4f8620cd-52c9-4f55-aaf7-8aa359cb271f",
    "name": "CMD + Click should immediately select the deepest item in the hierarchy",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: Low<br>Select: Usability<br>Status: Done<br>Target group: Professional</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "0316cc26-2fe0-46c1-95d7-400caab31020",
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "5602d8d2-4ed7-4f02-8469-a1da1c93e8b5",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "11de7bbf-c70e-442e-81a4-fb4d6544c87c",
    "name": "Color palette should allow adding custom colors manually",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: Low<br>Select: Discoverability<br>Target group: Professional</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "ca64cfcc-cdaf-4b6d-8dc9-bdcaf88e0c27",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "5602d8d2-4ed7-4f02-8469-a1da1c93e8b5",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "02b3dc45-8aef-4044-bf30-81017523972a",
    "name": "The Document label can be double-clicked, but renaming doesn’t stick",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Web<br>Priority: Low<br>Select: Usability<br>Target group: Amateur, Professional</p>\n<p><em>[Image: image.png]</em></p>\n<p>(Maybe a bug in Studio)</p>",
    "properties": {
      "8fd235ce-e4ad-4200-befe-d1cde3e563aa": "823eb63e-a4e2-4418-bbd6-e949b1010f63",
      "339c889f-df4c-4db0-aa5d-7f548a37bb0a": "5602d8d2-4ed7-4f02-8469-a1da1c93e8b5",
      "478b9c4d-a1d7-466b-af51-9062167f3ccf": [
        "f5bb9b5f-6de6-4bc2-8147-9946dcceadaa",
        "b806c720-57d5-40ce-8870-73ad73deb852"
      ],
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "1c768348-44e2-457d-a138-5e8e7261f85e"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "bf855456-76e0-491f-9a42-5b5263be8021",
    "name": "Text Style switching Web and Mobile",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Platform: Android, Web, iOS<br>Status: Next</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "c46146f7-b697-4008-becc-f1bd865aae8b": [
        "15fe21db-d3cf-4b1f-b51d-6fd14ce6a22b",
        "1c768348-44e2-457d-a138-5e8e7261f85e",
        "53760caa-36d8-4f3e-8f2b-5267a5923b5c"
      ],
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "feacf896-0920-490c-a431-7f70ffaeb709",
    "name": "Colorpicker default to CMYK as an option",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Status: Next</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "be0d28c5-ee82-4dad-a1cc-14e5f0a13961",
    "name": "Reducing complexity in the video timeline",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Status: Next</p>\n<p>through UI/UX research and prototyping. Focus on ‘foreground-first’ modes that hide advanced features by default while remaining accessible to power users.</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "35ca4c7e-7b8b-4b82-a2b3-1dada193b6d4",
    "name": "X-Y Axis Controls",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Status: Next</p>\n<p>Intuitive 2D coordinate controls for effect parameters (blur focal points, shadow offsets)</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "eab9606f-2184-411b-984f-6a407988ad1b",
    "name": "Slider with Number Input",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Status: Next</p>\n<p>Combined slider and numeric input for continuous value ranges</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "7992d55a-e809-4040-a015-f3b6a2a5512c",
    "name": "Text Font Picker/Chooser",
    "content": "",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "138debb0-6eb5-4ddb-8c1b-ed04aa140a3b",
    "name": "Core UI Components",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Status: Next</p>\n<p>Outline Buttons, icon-focused Hover logic</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "cbf95d40-ecb4-46df-9730-fa572b7587d2",
    "name": "Inspector Bar Consolidation",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Status: Next</p>\n<p>Grouping related controls into logical dropdowns (e.g., Appearance)</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "5bcac9e2-96d1-454d-b8cb-301ee72cf891",
    "name": "Updated Color/Fill Panel",
    "content": "",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "b3d00365-d236-46a0-a8c7-3f0c7df2d320",
    "name": "Layer Thumbnails",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Status: Next</p>\n<p>Compact layer panel with block previews for quick selection and reordering</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "51298a84-1d59-4fa6-ae83-1ca5550268ec",
    "name": "UI for Shape Selection",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Status: Next</p>\n<p>Shape picker aligned with Fill/Color panel logic</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "69afe694-85fd-429b-8272-02c50404ab5d",
    "name": "Crop UI Enhancements",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Status: Next</p>\n<p>Portrait/landscape toggles, ‘Original’ ratio locking, focus-retaining resizing</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "86a51c86-3f53-43b7-a93f-0a00e1ec758b",
    "name": "Tabs for Panels",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Status: Next</p>\n<p>Tabbed navigation for inspector panels (Animation IN/OUT/LOOP sections)</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "ff118140-0dd4-49e4-9b4c-34184709fbb6",
    "name": "Text Editing UI Enhancements",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Status: Next</p>\n<p>Task-oriented sheets for Font, Size, Color, and Format to reduce cognitive load</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "4f6e96cd-0f1f-4f26-b089-38ab6f420b7d",
    "name": "Color Gradients",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Status: Next</p>\n<p>Gradient presets as library assets</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  },
  {
    "id": "d9807748-7cf3-4171-8dee-9dd864c56684",
    "name": "Toggle Switches & Steppers",
    "content": "<p>IMG.LY SDK Phase 1 Fixes: No<br>Status: Next</p>\n<p>Precision input controls for fine-tuning values (opacity, scale, timing)</p>",
    "properties": {
      "5b99e9a1-2a5b-41f7-aa6e-848c47383e2c": "8cfa91a2-c09b-4a4e-bf20-d3def1a3a158",
      "7363056f-f3b1-41e0-9f9e-becd5d87ad38": false
    }
  }
];

export function createImportedDatabase(): Database {
  return {
    id: 'ce02710b-187f-468e-a4e3-b3a4ea05ef19',
    name: 'The Ultimate UI/UX Issue List',
    properties: [statusProperty, categoryProperty, priorityProperty, targetGroupProperty, platformProperty, phase1Property],
    items: items.map(item => ({
      ...item,
      createdAt: new Date(),
      updatedAt: new Date(),
    })),
    filters: [],
    sorts: [],
    groupBy: null,
  };
}
