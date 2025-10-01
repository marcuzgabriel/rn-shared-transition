require 'json'

package = JSON.parse(File.read(File.join(__dir__, '../package.json')))

Pod::Spec.new do |s|
  s.name           = 'ExpoHeroTransitions'
  s.version        = package['version']
  s.summary        = package['description']
  s.description    = package['description']
  s.license        = package['license']
  s.author         = package['author']
  s.homepage       = package['homepage']
  s.platforms      = { :ios => '13.4', :tvos => '13.0' }
  s.swift_version  = '5.4'
  s.source         = { git: 'https://github.com/yourusername/expo-hero-transitions' }
  s.static_framework = true

  s.dependency 'ExpoModulesCore'
  
  # Add Hero as a dependency
  s.dependency 'Hero', '~> 1.6'

  # Swift/Objective-C compatibility
  s.source_files = "**/*.{h,m,swift}"
end