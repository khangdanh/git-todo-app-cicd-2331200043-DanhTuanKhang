const { TodoService } = require('../../js/model');
const { Controller } = require('../../js/controller');

// Mock the View because we are not testing the UI, only Controller-Model interaction.
const mockView = {
    update: jest.fn(),
    bindAddTodo: jest.fn(),
    bindToggleTodo: jest.fn(),
    bindRemoveTodo: jest.fn(),
};

describe('Controller-Service Integration Tests', () => {
    let service;
    let controller;

    beforeEach(() => {
        service = new TodoService();
        service.todos = []; // Reset singleton for tests
        controller = new Controller(service, mockView);
    });

    test('handleAddTodo should call service.addTodo and update the model', () => {
        // TODO: Call the controller's handleAddTodo method with some test text.
        // Then, get the list of todos directly from the service.
        // Assert that the service's todos array has a length of 1.
        // Assert that the text of the first todo in the service matches the input.
        const testText = 'Learning Unit Test';

        controller.handleAddTodo(testText);

        const todos = service.getTodos();

        expect(todos).toHaveLength(1);
        expect(todos[0].text).toBe(testText);
        expect(todos[0].completed).toBe(false);
    });

    test('handleRemoveTodo should call service.removeTodo and update the model', () => {
        // TODO: First, directly add a todo to the service.
        // Get the ID of the new todo.
        // Call the controller's handleRemoveTodo method with that ID.
        // Assert that the service's todos array is now empty.
        service.addTodo('Add and delete');
        const todosBefore = service.getTodos();
        const idToDelete = todosBefore[0].id;

        controller.handleRemoveTodo(idToDelete);

        const todosAfter = service.getTodos();
        expect(todosAfter).toHaveLength(0);
        
        const found = todosAfter.find(t => t.id === idToDelete);
        expect(found).toBeUndefined();
    });
});
