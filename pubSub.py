class PubSub :


    def __init__(self):
        self.events = {}


    def Subscribe(self,event,callback):
       if event not in self.events:
             self.events[event] = []

       self.events[event].append(callback)

    def Unsubscribe(self,event,callback):
        if event not in self.events:
            return 
        self.events[event] = [
            x for x in self.events[event]
            if(x != callback)
        ]
    def Publish(self,event,data):
        if event not in self.events:
            return
        for callback in self.events[event]:
            callback(data)

pubsub = PubSub()

def news_handler(data):
    print("Received:", data)

pubsub.Subscribe("Todays News", news_handler)

pubsub.Publish("Todays News", "theft on broad day light")