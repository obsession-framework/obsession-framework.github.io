---
title: Build a todo app
description: Build a small todo app with Obsession, one idea per step, from an empty Spring Boot application to server handlers.
---

This guide builds a small todo app step by step. Each step adds one idea. At the end you have
a todo app in five short classes.

## Add Obsession to a Spring Boot application

Obsession needs **Java 21** and a **Spring Boot 4.2** application with Spring MVC. Releases are
published through [JitPack](https://jitpack.io/#danyazero/obsession). Add the repository and two
dependencies to `build.gradle`:

```groovy
repositories {
    mavenCentral()
    maven { url 'https://jitpack.io' }
}

dependencies {
    implementation 'com.github.danyazero.obsession:obsession-spring-boot-starter:v0.3.4'
    annotationProcessor 'com.github.danyazero.obsession:processor:v0.3.4'
}
```

- `obsession-spring-boot-starter` serves the pages. It brings the Obsession API, the browser
  runtime and Spring MVC.
- `processor` compiles the pages when you build the project. Without it, the application starts,
  but it has no pages.

## Show a page

A page is a class with `@Page`. It implements `ReactiveComponent`, and its `render()` method
returns the view. Elements such as `main`, `h1` and `div` are static methods of
`ReactiveElements`:

```java
import ua.danyazero.obsession.api.Page;
import ua.danyazero.obsession.api.Text;
import ua.danyazero.obsession.api.component.ReactiveComponent;
import ua.danyazero.obsession.api.view.ReactiveView;

import static ua.danyazero.obsession.api.elements.ReactiveElements.*;

@Page(path = "/", title = "Todo")
public class TodoPage implements ReactiveComponent {

    @Override
    public ReactiveView render() {
        return main(
                h1(Text.of("Todo"))
        );
    }
}
```

Run the application with `./gradlew bootRun` (Maven: `./mvnw spring-boot:run`) and open http://localhost:8080. Spring has a mapping
for `/` now. You did not write it: the processor found the page when it compiled the project.

## Show the tasks

A task is a record:

```java
public record Task(int id, String title, boolean done) { }
```

The page keeps its tasks in a `ReactiveList` in a `@State` field. `each(...)` shows one row for
each task:

```java
@State ReactiveList<Task> tasks = ReactiveList.of(
        new Task(1, "Read the README", true),
        new Task(2, "Build a todo app", false)
);

@Override
public ReactiveView render() {
    return main(
            h1(Text.of("Todo")),
            ul(tasks.each(Task::id, TaskRow::new))
    );
}
```

The first argument of `each(...)` is the key of an item. With the key, the browser knows which row
belongs to which task, so it updates only the rows that changed. The second argument makes the
row. A row is a component of its own:

```java
public class TaskRow implements ReactiveComponent {

    Ref<Task> task;

    public TaskRow(Ref<Task> task) {
        this.task = task;
    }

    @Override
    public ReactiveView render() {
        return li(Text.of(task.get().title()));
    }
}
```

A row does not get a copy of the task. It gets a `Ref<Task>`, a reference to its place in the
list. `task.get()` reads the task.

## Change a task from its row

A `Ref` can also change its task. `set(...)` gives a new value to one component of the record, and
`remove()` takes the task out of the list:

```java
@Override
public ReactiveView render() {
    return li(
            input(it -> it
                    .type("checkbox")
                    .checked(task.get().done())
                    .onClick(() -> task.set(Task::done, !task.get().done()))),
            span(Text.of(task.get().title())),
            button(it -> it.onClick(task::remove), Text.of("Delete"))
    );
}
```

The lambda in `onClick(...)` is an event handler. It runs in the browser: the processor compiled
it to JavaScript. The list belongs to the page, but the row can change its own task through its
`Ref`.

## Add a task

The form for a new task is one more component. It keeps the text of the input in its own `@State`
field:

```java
public class NewTask implements ReactiveComponent {

    Consumer<String> onAdd;

    @State String title = "";

    public NewTask(Consumer<String> onAdd) {
        this.onAdd = onAdd;
    }

    void add() {
        onAdd.accept(title);
        title = "";
    }

    @Override
    public ReactiveView render() {
        return div(
                input(it -> it
                        .placeholder("What needs to be done?")
                        .value(title)
                        .onKeyUp(e -> title = e.target.value)),
                button(it -> it.onClick(this::add), Text.of("Add"))
        );
    }
}
```

A handler can take the event: `e.target` is the input. A handler can also be a method of the
component, such as `this::add`.

`NewTask` does not know about the list. It only calls `onAdd`, and the page decides what to do
with the title. Only the component that keeps a list in a `@State` field can add to it:

```java
@State int nextId = 3;

@Override
public ReactiveView render() {
    return main(
            h1(Text.of("Todo")),
            new NewTask(title -> tasks.add(new Task(nextId++, title, false))),
            ul(tasks.each(Task::id, TaskRow::new))
    );
}
```

You use a component as you use any Java object: you call its constructor.

## Filter the tasks

The page can read the list in `render()`. `where(...)` shows only some of the tasks, and
`empty(...)` gives the view for an empty list:

```java
@State boolean showAll = true;

@Override
public ReactiveView render() {
    var shown = tasks.where(t -> showAll || !t.done());

    return main(
            h1(Text.of("Todo")),
            new NewTask(title -> tasks.add(new Task(nextId++, title, false))),
            button(it -> it.onClick(() -> showAll = !showAll),
                    Text.of(showAll ? "All" : "Active")),
            ul(
                    shown.each(Task::id, TaskRow::new)
                            .empty(p(Text.of("Nothing to do.")))
            ),
            footer(Text.of(shown.size() + " shown"))
    );
}
```

`shown` is a local variable of `render()`. The list and the footer read the same `shown`, so the
page filters the tasks one time. A local variable can keep a primitive, a `String`, an enum, a
record or a `ReactiveList`, but not an element or a handler.

When you click "All", the done tasks go away, and the counter changes with the list. You did not
tell the page what to update: it knows which values each part of the view reads.

`where(...)` only changes what you see. The list still has all the tasks, and each row still
changes its own task. To change the order, use `sortedBy(Task::title)` or `reversed()` in the
same way.

## Style it

A style is a field of type `Style`. You give it to an element with `style(...)`:

```java
final Style ROW = s -> s
        .display(Display.FLEX)
        .alignItems(AlignItems.CENTER)
        .gap(px(8));

final Style TITLE = s -> s
        .flexGrow(1)
        .when(task.get().done(), st -> st
                .textDecoration(TextDecoration.LINE_THROUGH)
                .opacity(0.5));
```

```java
return li(it -> it.style(ROW),
        input(...),
        span(it -> it.style(TITLE), Text.of(task.get().title())),
        button(...)
);
```

`px(...)` comes from `Css`, and `Display`, `AlignItems` and the other values are enums, so you
cannot misspell a property or a value. A style can read the state: `when(...)` adds the
declarations only while the task is done. The styles of one component do not leak into other
components.

## Load the tasks on the server

Until now, the tasks are written in the page. In a real application, they come from a database or
from another service. Here a Spring bean gives them:

```java
@Service
public class TaskService {

    public List<Task> findAll() {
        return List.of(
                new Task(1, "Read the README", true),
                new Task(2, "Build a todo app", false)
        );
    }
}
```

The page gets the tasks in a method with `@Load`:

```java
@State ReactiveList<Task> tasks;
@State int nextId;

@Load
void load(TaskService service) {
    var all = service.findAll();
    tasks = ReactiveList.copyOf(all);
    nextId = all.size() + 1;
}
```

This method is a loader. It runs on the server for each request, before the component renders. Its
parameters are Spring beans, so you do not keep the service in a field. The loader writes the
`@State` fields, the server renders the page with these values, and the browser starts with the same
values. The browser does not call a loader: after the first render, the handlers change the state as
before.

A component can have more than one loader. They run in the order in which you declare them. A child
component can have its own loaders too. The loaders of the parent are complete before the child is
made, so the arguments of the child can use the loaded state.

## Dynamic page title

The title of the page is still the constant "Todo". To show the loaded tasks in it, move the title
from `@Page` into a method with `@Head`:

```java
@Page(path = "/")
public class TodoPage implements ReactiveComponent {

    // ...

    @Head
    HeadView head() {
        return headOf(title("Todo (" + tasks.size() + ")"));
    }
}
```

`headOf` and `title` come from `HeadElements`. The method runs on the server after the loader, so it
sees the loaded tasks. The server writes the head one time: a task that you add later does not
change the title.

## Save a new task on the server

The loader reads the tasks from the service, but a task that you add stays in the browser. When you
open the page again, the task is gone. To keep it, the handler must give it to the service.

First, the service keeps its tasks and gets a method that adds a task. The tasks stay in memory
here; a real service writes them to a database:

```java
@Service
public class TaskService {

    private final List<Task> tasks = new ArrayList<>(List.of(
            new Task(1, "Read the README", true),
            new Task(2, "Build a todo app", false)
    ));

    public synchronized List<Task> findAll() {
        return List.copyOf(tasks);
    }

    public synchronized Task add(String title) {
        if (title.isBlank()) {
            throw new IllegalArgumentException("Write a title first");
        }
        var task = new Task(tasks.size() + 1, title, false);
        tasks.add(task);
        return task;
    }
}
```

A handler can take a Spring bean as a parameter, as a loader does. Change `add` in `NewTask`:

```java
Consumer<Task> onAdd;

@State String title = "";

public NewTask(Consumer<Task> onAdd) {
    this.onAdd = onAdd;
}

void add(TaskService service) {
    var text = title;
    title = "";
    try {
        onAdd.accept(service.add(text));
    } catch (Exception failure) {
        title = text;
    }
}
```

This is a server handler. The processor divides it: `service.add(text)` uses the bean, so it runs
on the server. All other code runs in the browser. When you click "Add", the input becomes empty at
once, and the browser sends a request with the value of `text`. The server calls the service and
sends back the new task, and the browser gives it to `onAdd`. If the call fails, the `catch` clause
puts the text back into the input. The browser can send any value, so the service checks the title.

The service gives the id now, so `NewTask` gives a `Task` to the page, not a title. The page only
adds it to the list, and it does not need `nextId` any more:

```java
@Load
void load(TaskService service) {
    tasks = ReactiveList.copyOf(service.findAll());
}

// in render():
new NewTask(tasks::add),
```

`tasks::add` is a short form of `task -> tasks.add(task)`.

The request takes some time. To show it, `NewTask` reads the status of its handler:

```java
import static ua.danyazero.obsession.api.action.HandlerStatus.*;

@Override
public ReactiveView render() {
    return div(
            input(...),
            button(it -> it
                    .disabled(isPending(this::add))
                    .onClick(this::add), Text.of("Add")),
            isFailed(this::add) ? p(Text.of(errorOf(this::add))) : null
    );
}
```

`isPending(this::add)` is `true` while the call runs, so the button is disabled. `isFailed(this::add)`
is `true` when the last call failed, and only then the page shows the paragraph with the error.
`errorOf(this::add)` gives the message of the exception. When a new call starts, the error goes
away, and the paragraph too. The `catch` clause puts the text back, but it does not hide the error:
the status records it. Thus the component has no field for the pending state and no field for the
error.

Next: read [The build pipeline](/architecture/build/) to see what the processor makes from these classes.
