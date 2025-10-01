import ExpoModulesCore
import Hero
import UIKit

public class ExpoHeroTransitionsModule: Module {
  private var heroDelegate: HeroTransitionDelegate?
  
  public func definition() -> ModuleDefinition {
    Name("ExpoHeroTransitions")

    // Define events that can be emitted to JavaScript
    Events("onTransitionStart", "onTransitionComplete")
    
    // Define the native view
    View(ExpoHeroTransitionsView.self) {
      Prop("heroId") { (view, heroId: String) in
        view.heroId = heroId
      }
    }
    
    // Function to enable Hero on navigation controller
    Function("enableHeroOnNavigationController") {
      DispatchQueue.main.async {
        self.setupHeroForAllViewControllers()
      }
    }

    // Enable/disable Hero for a view controller
    Function("enableHero") { (viewTag: Int, enabled: Bool) in
      DispatchQueue.main.async {
        guard let view = self.findViewByTag(viewTag) else {
          print("ExpoHeroTransitions: Could not find view with tag \(viewTag)")
          return
        }
        
        // Find the view controller
        if let viewController = self.findViewController(for: view) {
          viewController.hero.isEnabled = enabled
          print("ExpoHeroTransitions: Set hero.isEnabled = \(enabled) for view controller")
        } else {
          print("ExpoHeroTransitions: Could not find view controller for view")
        }
      }
    }

    // Set Hero ID for a view
    Function("setHeroId") { (viewTag: Int, heroId: String) in
      DispatchQueue.main.async {
        // Try multiple ways to find the view
        if let view = self.findViewByTag(viewTag) {
          view.hero.id = heroId
          print("✨ ExpoHeroTransitions: Set hero.id = '\(heroId)' for view (tag: \(viewTag))")
        } else {
          print("⚠️ ExpoHeroTransitions: Could not find view with tag \(viewTag)")
        }
      }
    }

    // Set Hero modifiers for a view
    Function("setHeroModifiers") { (viewTag: Int, modifiers: [[String: Any]]) in
      DispatchQueue.main.async {
        guard let view = self.findViewByTag(viewTag) else {
          print("ExpoHeroTransitions: Could not find view with tag \(viewTag)")
          return
        }
        
        var heroModifiers: [HeroModifier] = []
        
        for modifier in modifiers {
          if let type = modifier["type"] as? String {
            switch type {
            case "fade":
              heroModifiers.append(.fade)
              
            case "scale":
              if let value = modifier["value"] as? Double {
                heroModifiers.append(.scale(CGFloat(value)))
              }
              
            case "translate":
              if let valueDict = modifier["value"] as? [String: Double] {
                let x = CGFloat(valueDict["x"] ?? 0)
                let y = CGFloat(valueDict["y"] ?? 0)
                let z = CGFloat(valueDict["z"] ?? 0)
                heroModifiers.append(.translate(x: x, y: y, z: z))
              }
              
            case "rotate":
              if let value = modifier["value"] as? Double {
                heroModifiers.append(.rotate(CGFloat(value)))
              }
              
            case "cascade":
              if let value = modifier["value"] as? Double {
                heroModifiers.append(.cascade(delta: value))
              } else {
                heroModifiers.append(.cascade)
              }
              
            case "delay":
              if let value = modifier["value"] as? Double {
                heroModifiers.append(.delay(value))
              }
              
            default:
              print("ExpoHeroTransitions: Unknown modifier type '\(type)'")
            }
          }
        }
        
        view.hero.modifiers = heroModifiers
        print("ExpoHeroTransitions: Set \(heroModifiers.count) modifiers for view")
      }
    }

    // Set modal animation type
    Function("setModalAnimationType") { (type: String) in
      DispatchQueue.main.async {
        guard let rootVC = UIApplication.shared.windows.first?.rootViewController else {
          print("ExpoHeroTransitions: Could not find root view controller")
          return
        }
        rootVC.hero.modalAnimationType = self.parseAnimationType(type)
        print("ExpoHeroTransitions: Set modal animation type to '\(type)'")
      }
    }

    // Set navigation animation type
    Function("setNavigationAnimationType") { (type: String) in
      DispatchQueue.main.async {
        guard let rootVC = UIApplication.shared.windows.first?.rootViewController else {
          print("ExpoHeroTransitions: Could not find root view controller")
          return
        }
        
        if let navController = rootVC as? UINavigationController {
          navController.hero.navigationAnimationType = self.parseNavigationAnimationType(type)
          print("ExpoHeroTransitions: Set navigation animation type to '\(type)'")
        } else {
          print("ExpoHeroTransitions: Root view controller is not a UINavigationController")
        }
      }
    }
  }

  // MARK: - Helper Functions
  
  private func setupHeroForAllViewControllers() {
    guard let window = UIApplication.shared.windows.first else {
      print("❌ ExpoHeroTransitions: No window found")
      return
    }
    
    print("🔍 ExpoHeroTransitions: Setting up Hero...")
    
    // Enable Hero on all view controllers
    if let rootVC = window.rootViewController {
      print("📱 Root VC: \(type(of: rootVC))")
      enableHeroRecursively(on: rootVC)
    }
    
    print("✅ ExpoHeroTransitions: Hero setup complete")
  }
  
  private func enableHeroRecursively(on viewController: UIViewController) {
    viewController.hero.isEnabled = true
    print("  ✓ Enabled Hero on: \(type(of: viewController))")
    
    // Enable on all children
    for child in viewController.children {
      enableHeroRecursively(on: child)
    }
    
    // If it's a navigation controller, set animation type
    if let navController = viewController as? UINavigationController {
      navController.hero.navigationAnimationType = .auto
      print("  ✓ Set navigation animation on UINavigationController")
    }
  }
  
  private func findViewByTag(_ tag: Int) -> UIView? {
    // Try to find in all windows
    for window in UIApplication.shared.windows {
      if let view = findViewRecursively(in: window, withTag: tag) {
        return view
      }
    }
    return nil
  }
  
  private func findViewRecursively(in view: UIView, withTag tag: Int) -> UIView? {
    if view.tag == tag {
      return view
    }
    
    for subview in view.subviews {
      if let found = findViewRecursively(in: subview, withTag: tag) {
        return found
      }
    }
    
    return nil
  }

  private func findViewController(for view: UIView) -> UIViewController? {
    var responder: UIResponder? = view
    while responder != nil {
      if let viewController = responder as? UIViewController {
        return viewController
      }
      responder = responder?.next
    }
    return nil
  }

  private func parseAnimationType(_ type: String) -> HeroDefaultAnimationType {
    switch type {
    case "fade":
      return .fade
    case "zoom":
      return .zoom
    case "zoomOut":
      return .zoomOut
    case "slide":
      return .slide(direction: .left)
    default:
      return .auto
    }
  }

  private func parseNavigationAnimationType(_ type: String) -> HeroDefaultAnimationType {
    switch type {
    case "fade":
      return .fade
    case "none":
      return .none
    default:
      return .auto
    }
  }
}