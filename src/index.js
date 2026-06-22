class PubSub {
  constructor() {
    this.events = {};
  }

  Publish(event, data) {
    if (!this.events[event]) return;

    this.events[event].forEach((callback) => {
      callback(data);
    });
  }

  Subscribe(event, callback) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(callback);
  }

  Unsubscribe(event, callback) {
    if (!this.events[event]) return;
    this.events[event] = this.events[event].filter((fn) => fn !== callback);
  }

  printEvents() {
    console.log(this.events);
  }
}

const pubsub = new PubSub();

const newsHandler = (data) => {
  console.log('Successfully subscribed to news');
  console.log(data);
};

pubsub.Subscribe('Todays News', newsHandler);

pubsub.Unsubscribe('Todays News', newsHandler);

pubsub.Publish('Todays News', 'theft on broad day light');

pubsub.printEvents();
