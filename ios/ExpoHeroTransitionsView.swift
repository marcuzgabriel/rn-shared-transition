import ExpoModulesCore
import Hero
import UIKit

class ExpoHeroTransitionsView: ExpoView {
  var heroId: String? {
    didSet {
      if let heroId = heroId {
        self.hero.id = heroId
        print("✅ Set hero.id = '\(heroId)' on native view")
        
        // Also enable Hero on the view controller
        if let viewController = findViewController() {
          viewController.hero.isEnabled = true
          print("✅ Enabled Hero on view controller: \(type(of: viewController))")
        }
      }
    }
  }
  
  private func findViewController() -> UIViewController? {
    var responder: UIResponder? = self.next
    while responder != nil {
      if let viewController = responder as? UIViewController {
        return viewController
      }
      responder = responder?.next
    }
    return nil
  }
}