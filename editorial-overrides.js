/* Reviewed editorial overrides only. Stable workout IDs; no health or user data. */
(function(){'use strict';const rows=[];const flags={"calendar":true,"charts":true};window.EAGLEFIT_FEATURES=Object.freeze(flags);for(const x of rows){const w=window.EAGLEFIT_WORKOUTS.find(w=>w.id===x.id);if(w){if(x.title)w.title=x.title;if(x.description)w.description=x.description;}}})();
