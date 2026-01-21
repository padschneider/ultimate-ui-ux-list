# Inspector text input behavior does not meet expectations

IMG.LY SDK Phase 1 Fixes: No
Platform: Web
Priority: Medium
Select: Behavior
Status: Next
Target group: Professional

- Entering a value in a text box doesn’t need to live-update the value on the canvas (this is for Pro users; live updating makes sense for
- Escape should restore the previous value of the input box if it was not live-updated
- Enter should finish editing an input box and remove the focus
    - Currently, the canvas is updated on every change. This is especially jarring when resizing page dimensions.