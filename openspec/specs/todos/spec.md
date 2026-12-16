# todos Specification

## Purpose

A small, dependency-free browser todo list that lets a user add tasks, track completion, filter the list, and keep state in browser local storage.

## Requirements

### Requirement: Add a todo

The app SHALL let a user add a todo from non-empty text. Leading and trailing whitespace SHALL be trimmed, empty input SHALL be rejected, and the existing list SHALL NOT be mutated in place.

#### Scenario: Add a valid todo

- **WHEN** the user submits the text "Write tests" with surrounding whitespace
- **THEN** a new incomplete todo with text "Write tests" is added to the list and the input is cleared

#### Scenario: Reject an empty todo

- **WHEN** the user submits only whitespace
- **THEN** no todo is added and the list is unchanged

### Requirement: Toggle completion

The app SHALL let a user mark an incomplete todo as completed and a completed todo as incomplete.

#### Scenario: Mark a todo completed

- **WHEN** the user toggles an incomplete todo
- **THEN** that todo becomes completed and its label is shown with completed styling

#### Scenario: Mark a todo active again

- **WHEN** the user toggles a completed todo
- **THEN** that todo becomes incomplete again

### Requirement: Delete a todo

The app SHALL let a user delete a single todo without affecting other todos.

#### Scenario: Delete one todo

- **WHEN** the user deletes a todo
- **THEN** only that todo is removed and the remaining todos keep their order

### Requirement: Filter todos

The app SHALL provide all, active, and completed filters. The active filter SHALL show only incomplete todos; the completed filter SHALL show only completed todos.

#### Scenario: View active todos

- **WHEN** the completed filter is active and the user chooses the active filter
- **THEN** only incomplete todos are rendered

#### Scenario: View completed todos

- **WHEN** the user chooses the completed filter
- **THEN** only completed todos are rendered

### Requirement: Clear completed todos

The app SHALL let a user clear all completed todos in one action while keeping incomplete todos.

#### Scenario: Clear completed items

- **WHEN** the list has incomplete and completed todos and the user clears completed
- **THEN** all completed todos are removed and incomplete todos remain

### Requirement: Show remaining count

The app SHALL show how many incomplete todos remain, using singular "item" for one and plural "items" otherwise.

#### Scenario: One item left

- **WHEN** exactly one todo is incomplete
- **THEN** the count reads "1 item left"

#### Scenario: Several items left

- **WHEN** zero or more than one todos are incomplete
- **THEN** the count reads "<n> items left"

### Requirement: Persist todos in the browser

The app SHALL save todos in browser local storage and restore valid saved todos after a reload. Invalid or corrupted stored data SHALL fall back to an empty list.

#### Scenario: Reload after adding a todo

- **WHEN** the user adds a todo and reloads the page
- **THEN** the saved todo is restored from local storage

#### Scenario: Ignore corrupted storage

- **WHEN** local storage contains invalid JSON
- **THEN** the app starts with an empty todo list
