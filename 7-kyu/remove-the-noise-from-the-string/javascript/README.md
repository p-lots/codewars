We have a broken message machine that introduces noise to our incoming messages. We know that our messages can't be written using `%$&/#·@|º\ª`. Unfortunately our machine introduces noise, which means that our message arrives with characters like: `%$&/#·@|º\ª` within our original message.

Your mission is to write a function which removes this noise from the message.

> Notice that noise can only be **`%$&/#·@|º\ª`** characters, other characters are not considered to be noise

For example:

```ruby
remove_noise("H%e&%$llo w&%or&$l$%d!")
# returns 'Hello world!'

# In order to keep the level of this Kata, in ruby version noise can have only `%$&/#@|\` chars.
````

```javascript
removeNoise("h%e&·%$·llo w&%or&$l·$%d")
// returns hello world
```

```coffeescript
removeNoise "h%e&·%$·llo w&%or&$l·$%d"
// returns hello world
```

```csharp
Kata.removeNoise("h%e&·%$·llo w&%or&$l·$%d")
// returns hello world
```

```fsharp
removeNoise "h%e&·%$·llo w&%or&$l·$%d"
// returns hello world
```

```python
remove_noise("h%e&·%$·llo w&%or&$l·$%d")
# returns hello world
```